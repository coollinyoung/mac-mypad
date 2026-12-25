import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { version } from "../.work/mac/pilot/product.mjs";
import { addressMatches, prepareLan, syncAddress } from "../.work/mac/desktop/lan-https.mjs";
import { publicClassroom } from "../.work/mac/desktop/public-https.mjs";
import { readyClassroom, checkHealth } from "../.work/mac/desktop/service.mjs";
import { launchBoard } from "../.work/mac/desktop/launcher.mjs";
import { Broker, random } from "../.work/mac/pilot/broker.mjs";

const name = "mp-" + "b".repeat(24) + ".mypad.dns.army", ip = "10.55.1.7", other = "10.55.2.8";
const origin = "https://" + name + ":8943";
const correct = () => [{ address:ip }];
const info = { ip, name, origin, publicTLS:true, expiry:Date.now()+600000, fingerprint:"test" };

test("MAC-10 同卡私有 IP 不等待、不寫入，公網仍需核對來源", async () => {
  await syncAddress({name,ip,previousIP:ip,resolve:correct,update:assert.fail,pause:assert.fail});
  const publicIP = "163.20.25.11", calls = [];
  await syncAddress({name,ip:publicIP,previousIP:publicIP,resolve:()=>[{address:publicIP}],
    update:(...args)=>calls.push(args),pause:assert.fail});
  assert.deepEqual(calls, [["address",publicIP]]);
});

test("MAC-10 換卡與首次啟用先更新 DNS，短延遲與超過舊上限都能恢復，僅更新一次", async () => {
  for (const after of [100, 32000, 60500]) {
    let time=0, writes=0;
    const countdown=[];
    await syncAddress({name,ip,previousIP:after===100?undefined:other,fresh:after===100,
      clock:()=>time, pause:async ms=>{time+=ms;},
      progress:(step,left)=>{if(step==="waiting")countdown.push(left);},
      update:async (action,value)=>{assert.equal(action,"address");assert.equal(value,ip);writes++;},
      resolve:async () => {
        assert.equal(writes,1);
        if (!time) throw Error("暫時查無記錄");
        return time<after?[...correct(),{address:other}]:correct();
      }});
    assert.equal(writes,1);
    assert.ok(time>=after && time<=after+3000);
    if (after===100) assert.equal(time,250);
    assert.equal(countdown[0],75);
    assert.ok(countdown.at(-1)<=75);
  }
});

test("MAC-10 持續錯誤或混合解析必須在期限內停止，拒絕簽發",async()=>{
  let elapsed=0;
  await assert.rejects(syncAddress({name,ip,resolve:()=>[{address:other},...correct()],
    update:async()=>{},pause:async ms=>{elapsed+=ms;},clock:()=>elapsed}),/DNS/);
  assert.equal(elapsed,75000);
  assert.equal(await addressMatches(name,ip,()=>new Promise(()=>{}),15),false);
  const calls=[];
  await assert.rejects(prepareLan({ip,secret:{read:()=>null,write:assert.fail},client:assert.fail,
    broker:{lan:async action=>{calls.push(action);return {name};}},resolve:()=>[],pause:async()=>{}}),/DNS/);
  assert.deepEqual(calls,["plan","address"]);
});

test("MAC-10 取消後延遲回覆不能再開板、重寫 DNS 或申請憑證",async()=>{
  const ctrl=new AbortController(), calls=[];
  let reply;
  const pending=prepareLan({ip,secret:{read:()=>null,write:assert.fail},client:assert.fail,
    broker:{lan:async action=>{calls.push(action);return {name};}},
    signal:ctrl.signal,resolve:()=>new Promise(done=>{reply=done;setImmediate(()=>ctrl.abort());})});
  await assert.rejects(pending,/取消/);
  reply(correct());
  await new Promise(done=>setImmediate(done));
  assert.deepEqual(calls,["plan","address"]);
});

test("MAC-10 取消切換後選回舊網卡，快取相符仍重新核對遠端指向",async()=>{
  const files = new Map([["lan-"+name+".bin",{}]]);
  const secret = {read:k=>files.get(k),write:(k,v)=>files.set(k,v)};
  const writes = [];
  for(const selected of [other,ip]){
    const ctrl=new AbortController();
    await assert.rejects(prepareLan({ip:selected,previousIP:ip,secret,client:assert.fail,
      broker:{lan:async (a,n,v)=>{if(a==="address")writes.push(v);return {name};}},
      signal:ctrl.signal,resolve:correct,progress:step=>{if(step==="waiting")ctrl.abort();}}),/取消/);
  }
  assert.deepEqual(writes,[other,ip]);
});

test("MAC-10 登記與網址規劃只在暫時錯誤重試，拒絕與 DNS 寫入不重送",async()=>{
  for(const [action,status,retries] of [["network",503,1],["plan",502,1],["plan",403,0],["address",503,0]]) {
    let calls=0;
    const broker=new Broker({id:"test-host",desktop:true,key:random()},async()=>{
      calls++;
      return calls===1?new Response("",{status}):Response.json({name,extraIP:null});
    });
    const op=action==="network"?broker.network({startup:true}):broker.lan(action,name,ip);
    if (retries) await op;
    else await assert.rejects(op);
    assert.equal(calls,1+retries);
  }
});

test("MAC-10 暫時拒絕連線後恢復，錯誤 DNS、指紋或版本不得開瀏覽器",async()=>{
  let probes=0, opens=0;
  const url=origin+"/class#"+random();
  const host={activeCertificate:()=>info,connectionURL:()=>url};
  const open=u=>{assert.equal(u,url);opens++;};
  const opts={pause:async()=>{},matches:async()=>true,probe:async (url,_ca,expected)=>{
    assert.equal(url,origin);
    assert.deepEqual(expected,{ip,fingerprint:info.fingerprint});
    if(++probes<3)throw Object.assign(Error("refused"),{code:"ECONNREFUSED"});
  }};
  await launchBoard({...host,beforeOpen:()=>readyClassroom(info,ip,opts)},{open});
  assert.equal(probes,3);
  for(const variant of [
    {matches:async()=>false,probe:assert.fail},
    {probe:async()=>{throw Object.assign(Error("busy"),{code:"ECONNREFUSED"});}},
    {probe:async()=>{throw Error("fingerprint");}},
    {probe:async()=>{throw Error("version");}},
  ]) {
    await assert.rejects(launchBoard({...host,beforeOpen:()=>readyClassroom(info,ip,{...opts,...variant})},{open}));
  }
  assert.equal(opens,1);
});

test("MAC-10 只有主機瀏覽器成功兌換當次邀請才停止顯示重開提示",()=>{
  let received=0;
  const cls=publicClassroom({middleware:()=>{}},info,()=>received++);
  for(const [method,address,status] of [["GET",ip,200],["POST",other,204],["POST",ip,403],["POST",ip,204]]){
    const res=Object.assign(new EventEmitter(),{statusCode:status});
    cls.middleware({headers:{host:name+":8943"},socket:{servername:name,remoteAddress:address},
      originalUrl:"/class",method},res,()=>{});
    assert.equal(received,0);
    res.emit("finish");
  }
  assert.equal(received,1);
});
