import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { interfacesOnMac } from "../src/network.mjs";
import { authorizedInterfaces, selectedInterface } from "../.work/mac/desktop/interfaces.mjs";
import { controller } from "../.work/mac/desktop/service.mjs";
import { prepareLan, verifyMaterial, publicTLS } from "../.work/mac/desktop/lan-https.mjs";
import { createRequire } from "node:module";
import { mkdtempSync, rmSync } from "node:fs";
import { Agent, request } from "node:https";
import { startServer } from "../.work/mac/base/board/src/server/server.mjs";
import { Broker } from "../.work/mac/pilot/broker.mjs";
import { createClassroom } from "../.work/mac/pilot/classroom.mjs";
import { publicClassroom } from "../.work/mac/desktop/public-https.mjs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createServer, connect } from "node:tls";
import { once } from "node:events";
const forge=createRequire(new URL("../.work/mac/package.json",import.meta.url))("node-forge");

test("Mac release, board and TLS health check agree while retaining the classroom identifier", async()=>{
  const read=name=>JSON.parse(readFileSync(name,"utf8"));
  const app=read(".work/mac/package.json");
  assert.equal(app.version, "1.0.54");
  assert.equal(app.version, read("package.json").version);
  assert.equal(app.version, read(".work/mac/base/board/package.json").version);
  assert.equal(app.version, (await import("../.work/mac/pilot/product.mjs")).version);
  assert.equal(app.build.appId, "tw.mypad.mac.pilot");
  assert.equal(read(".work/upstream/package.json").version,"1.0.49");
});

test("hardware ports only, active en devices, no bridges/VPN, no unauthorized public IP", async()=>{
  const snapshot = Object.fromEntries(["en0","en2","en4","en7","utun5","bridge0"].map((name,i)=>[
    name,[{address:i===3?"8.8.8.8":"10.0.0."+(i+1),family:"IPv4",internal:false,cidr:(i===3?"8.8.8.8":"10.0.0."+(i+1))+"/24"}]
  ]));
  const {rows, active}=await interfacesOnMac(async (exe,args)=>{
    if(exe==="/usr/sbin/networksetup") return {stdout:Object.keys(snapshot).map((d,i)=>
      "Hardware Port: "+["Wi-Fi","USB LAN","Virtual Ethernet","Ethernet","VPN","Thunderbolt Bridge"][i]+"\nDevice: "+d+"\nEthernet Address: 01:00:00:00:00:02\n"
    ).join("\n")};
    assert.equal(exe,"/sbin/ifconfig");
    return {stdout:args[0]+": flags=1<UP,RUNNING>\n\tstatus: "+(args[0]==="en2"?"inactive":"active")};
  },()=>snapshot);
  const result=await authorizedInterfaces(rows,active);
  assert.deepEqual(result.rows.map(r=>r.name),["en0"]);
  assert.equal(result.blocked[0].ip,"8.8.8.8");
  assert.throws(()=>selectedInterface(result.rows,{name:"en0",ip:"10.0.0.9",bits:24}));
});
test("Keychain unavailable must fail closed",()=>{
  assert.throws(()=>controller({directory:mkdtempSync(join(tmpdir(),"mac-closed-")),crypto:{isEncryptionAvailable:()=>false}}),/加密/);
});
test("no Windows updater, embedded credentials, or release target",()=>{
  const pkg=JSON.parse(readFileSync(".work/mac/package.json"));
  assert.equal(pkg.build.publish,null);
  assert.equal(pkg.build.win,undefined);
  for(const f of ["index.html","ui.js","main.mjs","launcher.mjs","interfaces.mjs"]){
    const data=readFileSync(".work/mac/desktop/"+f,"utf8");
    assert.doesNotMatch(data,/powershell\.exe|LOCALAPPDATA|Windows x64|desktopUpdates|checkForUpdates|\.exe\b|updateInstall|updateCheck|client_secret/i);
  }
});
test("private DNS-01 fixture: validate certificate, reuse, automatic renewal, hot swap and refusal",async()=>{
  const name="mp-"+"d".repeat(24)+".mypad.dns.army", ip="10.12.3.4";
  const pki=forge.pki, keys=pki.rsa.generateKeyPair(2048);
  const root=pki.createCertificate();
  root.publicKey=keys.publicKey;
  root.serialNumber="01";
  root.validity.notBefore=new Date(Date.now()-60000);
  root.validity.notAfter=new Date(Date.now()+86400000*120);
  root.setSubject([{name:"commonName",value:"Ephemeral MyPad Test CA"}]);
  root.setIssuer(root.subject.attributes);
  root.setExtensions([{name:"basicConstraints",cA:true,critical:true},{name:"keyUsage",keyCertSign:true,cRLSign:true}]);
  root.sign(keys.privateKey,forge.md.sha256.create());
  const records=new Map(), calls=[];
  let count=0, clock=Date.now(), fail=false;
  const options={
    ip, ca:pki.certificateToPem(root), now:()=>clock,
    resolve:async()=>[{address:ip}],pause:async()=>{},
    secret:{read:k=>records.get(k),write:(k,v)=>records.set(k,v)},
    broker:{lan:async (op,host,val)=>{
      calls.push(op);
      if(op==="plan")return {name};
      assert.equal(host,name);
      assert.equal(val,op==="address"?ip:"v".repeat(43));
    }},
    client:()=>({
      createAccount:async o=>assert.equal(o.termsOfServiceAgreed,true),
      getAccountUrl:()=>"https://authority.invalid/account",
      auto:async o=>{
        assert.deepEqual(o.challengePriority,["dns-01"]);
        await o.challengeCreateFn({identifier:{type:"dns",value:name}},{type:"dns-01"},"v".repeat(43));
        await o.challengeRemoveFn();
        if(fail) throw Error("fixture failure");
        const csr=pki.certificationRequestFromPem(o.csr.toString());
        assert(csr.verify());
        const leaf=pki.createCertificate();
        leaf.publicKey=csr.publicKey;
        leaf.serialNumber="0"+(++count+1);
        leaf.validity.notBefore=root.validity.notBefore;
        leaf.validity.notAfter=new Date(clock+86400000*30);
        leaf.setSubject(csr.subject.attributes);
        leaf.setIssuer(root.subject.attributes);
        leaf.setExtensions([{name:"basicConstraints",cA:false},{name:"extKeyUsage",serverAuth:true},
          {name:"subjectAltName",altNames:[{type:2,value:name}]}]);
        leaf.sign(keys.privateKey,forge.md.sha256.create());
        return pki.certificateToPem(leaf);
      }
    })
  };
  const first=await prepareLan(options);
  assert.equal(first.info.origin,"https://"+name+":8943");
  assert.deepEqual(calls,["plan","address","present","cleanup"]);
  await verifyDedicatedBoard(first,options.ca);
  const saved=await prepareLan(options);
  assert.equal(saved.info.fingerprint,first.info.fingerprint);
  assert.equal(count,1);
  const context=publicTLS(first);
  const server=createServer(context.options,socket=>socket.end());
  server.listen(0,"127.0.0.1");
  await once(server,"listening");
  const handshake=async servername=>{
    const socket=connect({port:server.address().port,host:"127.0.0.1",servername,ca:options.ca,rejectUnauthorized:true});
    socket.setTimeout(4000,()=>socket.destroy(Error("timeout")));
    try{
      await once(socket,"secureConnect");
      assert.equal(socket.authorized,true);
      return socket.getPeerCertificate().fingerprint256;
    }finally{socket.destroy();}
  };
  try {
  assert.equal(await handshake(name),first.info.fingerprint);
  await assert.rejects(handshake("wrong.invalid"));
  // No IP certificate or default TLS identity, even for an insecure test peer.
  assert.equal(context.options.cert,undefined);
  assert.equal(context.options.key,undefined);
  const unnamed=connect({port:server.address().port,host:"127.0.0.1",ca:options.ca,rejectUnauthorized:true});
  try { await assert.rejects(once(unnamed,"secureConnect"),e=>e.code!=="ERR_TLS_CERT_ALTNAME_INVALID"); }
  finally { unnamed.destroy(); }
  assert.throws(()=>publicTLS({...first,info:{...first.info,publicTLS:false}}));
  assert.throws(()=>context.replace({...first,info:{...first.info,expiry:0}}));
  clock=first.info.renewAt+1;
  const next=await prepareLan(options);
  assert.notEqual(next.info.fingerprint,first.info.fingerprint);
  assert.equal(count,2);
  context.replace(next);
  assert.equal(await handshake(name),next.info.fingerprint);
  assert.throws(()=>context.replace({...next,info:{...next.info,name:"wrong.invalid"}}));
  await assert.rejects(verifyMaterial(name,{...next.material,key:first.material.key},options.ca));
  await assert.rejects(verifyMaterial(name,next.material));
  clock=next.info.renewAt+1;
  fail=true;
  const fallback=await prepareLan(options);
  assert(fallback.warning);
  assert.equal(fallback.info.fingerprint,next.info.fingerprint);
  await assert.rejects(prepareLan({...options,resolve:async()=>[{address:"10.0.0.1"}]}));
  await assert.rejects(prepareLan({...options,ip:"127.0.0.1"}));
  // A privately issued cached chain cannot start a production classroom.
  await assert.rejects(prepareLan({...options,ca:undefined}),/憑證/);
  }finally{server.close();}
});

// Run the packaged classroom on loopback with a disposable CA, without changing OS trust or DNS.
async function verifyDedicatedBoard(first,ca) {
  const {origin,name} = first.info;
  const room = publicClassroom(createClassroom(origin),first.info);
  const broker = new Broker({id:"smoke-lab",school:"fixture",desktop:true,key:"k".repeat(43),origin},
    async()=>{ throw Error("external login disabled in fixture"); });
  const dir=mkdtempSync(join(tmpdir(),"mac-public-board-"));
  let app;
  try {
    app=await startServer({directory:dir,dist:resolve(".work/mac/base/board/dist"),port:0,
      host:"127.0.0.1",tls:publicTLS(first).options,
      authOptions:{workshop:true,pilot:broker,classroom:room,dedicated:true}});
    const visit=(path,headers={},servername=name,method="GET",agent=false)=>new Promise((resolve,reject)=>{
      const req=request({hostname:"127.0.0.1",port:app.port,servername,agent,ca,
        rejectUnauthorized:true,timeout:5000,headers:{Host:new URL(origin).host,...headers},path,method},res=>{
        let body="";
        res.setEncoding("utf8");
        res.on("data",chunk=>{body+=chunk;});
        res.on("end",()=>resolve({status:res.statusCode,headers:res.headers,body}));
      });
      req.on("timeout",()=>req.destroy(Error("classroom timeout")));
      req.on("error",reject);
      req.end();
    });
    const ip={Host:"127.0.0.1:8943"};
    await assert.rejects(visit("/class",ip,""),e=>e.code!=="ERR_TLS_CERT_ALTNAME_INVALID");
    await assert.rejects(visit("/class",{},"wrong.invalid"));
    assert.equal((await visit("/class",ip)).status,403);
    assert.equal((await visit("/class")).status,200);
    assert.equal((await visit("/?view=home")).status,403);
    const entry=await visit("/class",{Origin:origin,"X-MyPad-Class":room.url.split("#")[1]},name,"POST");
    assert.equal(entry.status,204);
    const cookie=entry.headers["set-cookie"][0].split(";")[0];
    const home=await visit("/?view=home",{cookie});
    assert.equal(home.status,200);
    assert.ok(home.body.includes('id="loginPanel"'));
    assert.equal((await visit("/?view=home",{...ip,cookie})).status,403);
    // A browser may open a second connection for assets using a cached TLS session.
    for (const version of ["TLSv1.2","TLSv1.3"]) {
      const agent=new Agent({keepAlive:false,minVersion:version,maxVersion:version});
      try {
        for (let n=0;n<2;n++) {
          const page=await visit("/?view=home",{cookie},name,"GET",agent);
          assert.equal(page.status,200,version+" attempt "+(n+1));
        }
      } finally { agent.destroy(); }
    }
  } finally {
    await app?.close();
    rmSync(dir,{recursive:true,force:true});
  }
}
