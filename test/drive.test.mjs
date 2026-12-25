import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes, createCipheriv, createDecipheriv } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";
import { driveSettings, desktopActions } from "../.work/mac/desktop/drive.mjs";
import { startServer } from "../.work/mac/base/board/src/server/server.mjs";
import { hash, randomId } from "../.work/mac/base/board/src/server/database.mjs";
import https from "node:https";
import { checkDriveResource } from "../tools/drive-resource.mjs";
const { webkit } = createRequire(new URL("../.work/upstream/package.json", import.meta.url))("playwright");
const { generate } = createRequire(new URL("../.work/upstream/package.json", import.meta.url))("selfsigned");
const cert=await generate([{name:"commonName",value:"127.0.0.1"}],{
  keySize:2048, algorithm:"sha256",extensions:[{name:"subjectAltName",altNames:[{type:7,ip:"127.0.0.1"}]}],
});
const appRoot = resolve(".work/mac");
const resources = join(appRoot,"resources");
const file = "drive-desktop.json";
const scope = "https://www.googleapis.com/auth/drive.file";
const example = {
  project_id:"magnetic-alloy-517217-k7",
  client_id:"synthetic-desktop.apps.googleusercontent.com",
  client_secret:"test-only-desktop-value",
};
function temp(t) {
  const dir = mkdtempSync(join(tmpdir(),"mac-drive-check-"));
  t.after(()=>rmSync(dir,{recursive:true,force:true,maxRetries:3}));
  return dir;
}
function keychain() {
  const key=randomBytes(32);
  return {
    isEncryptionAvailable:()=>true,
    encryptString(s) {
      const iv=randomBytes(12);
      const cipher=createCipheriv("aes-256-gcm",key,iv);
      const text=Buffer.concat([cipher.update(s,"utf8"),cipher.final()]);
      return Buffer.concat([iv,cipher.getAuthTag(),text]);
    },
    decryptString(b) {
      const decipher=createDecipheriv("aes-256-gcm",key,b.subarray(0,12));
      decipher.setAuthTag(b.subarray(12,28));
      return Buffer.concat([decipher.update(b.subarray(28)),decipher.final()]).toString("utf8");
    }
  };
}

test("MAC-13 required Resources file is actually packaged and usable by the staged service",()=>{
  const manifest=JSON.parse(readFileSync(join(appRoot,"package.json")));
  assert.ok(manifest.build.extraResources.some(r=>r.from==="resources/"+file && r.to===file));
  checkDriveResource(resources);
  const loaded=driveSettings(resources,keychain());
  assert.ok(loaded.driveOptions.clientId && loaded.driveOptions.clientSecret);
  const html=readFileSync(join(appRoot,"base/board/dist/index.html"),"utf8");
  assert.ok(!html.includes(loaded.driveOptions.clientSecret));
  assert.ok(!html.includes("老師的 Windows 電腦"));
});

test("MAC-13 missing or invalid resources prevent distribution but leave local ZIP usable",async t=>{
  const dir=temp(t);
  for(const invalid of [undefined,"{",{}, {web:example},{installed:example,web:{}},
    {installed:{...example,refresh_token:"private"}},
    {installed:{...example,client_secret:""}},
    {installed:{...example,project_id:"other"}},
    {installed:{...example,client_id:"wrong"}},
    {installed:{...example,token_uri:"https://example.test"}},
    {installed:{...example,redirect_uris:["https://example.test"]}}]){
    if (invalid!==undefined) writeFileSync(join(dir,file),typeof invalid==="string" ? invalid:JSON.stringify(invalid));
    assert.throws(()=>checkDriveResource(dir),/Drive/);
    assert.equal(driveSettings(dir,keychain()).driveOptions.clientId,"");
  }
  const {run}=await classroom(t,"google",dir);
  assert.equal((await run("driveStatus")).available,false);
  await assert.rejects(run("driveAuthorize",""),{code:"DRIVE_CONFIG"});
  assert.match((await run("driveExportZip","","612")).name,/^612-MyPad-.*\.zip$/);
});

async function classroom(t, provider, resourceDir, saved) {
  const directory=saved?.directory ?? mkdtempSync(join(tmpdir(),"mac-drive-service-"));
  const vault=saved?.vault ?? keychain();
  const owner={sub:"test-"+provider,name:"Test teacher",authProvider:provider,email:"t@example.test"};
  const pilot={prune(){}}, opened=[];
  const setup=driveSettings(resourceDir,vault);
  let request, calls=0;
  setup.driveOptions.fetcher=async (url,options)=>{
    calls++;
    if (url==="https://oauth2.googleapis.com/token") {
      const form=options.body;
      assert.equal(form.get("client_id"),example.client_id);
      assert.ok(form.get("client_secret")===example.client_secret);
      assert.equal(form.get("redirect_uri"),request.get("redirect_uri"));
      assert.equal(createHash("sha256").update(form.get("code_verifier")).digest("base64url"),request.get("code_challenge"));
      if(form.get("code")==="offline") throw Error("offline");
      return Response.json({scope,access_token:"synthetic-access",refresh_token:"synthetic-refresh",expires_in:3600});
    }
    assert.ok(url.startsWith("https://www.googleapis.com/drive/v3/about?"));
    return Response.json({user:{emailAddress:"files@example.test",permissionId:"test",displayName:"Test"}});
  };
  const app=await startServer({...setup,directory,host:"127.0.0.1",port:0,tls:{cert:cert.cert,key:cert.private},dist:join(appRoot,"base/board/dist"),authOptions:{pilot}});
  let stopped=false;
  const stop=async()=>{if (!stopped) await app.close(); stopped=true};
  t.after(async()=>{await stop();if(!stoppedForRestart)rmSync(directory,{recursive:true,force:true,maxRetries:3});});
  let stoppedForRestart=false;
  const restart=async()=>{await stop();const next=await classroom(t,provider,resourceDir,{directory,vault}); stoppedForRestart=true; return next;};
  pilot.origin="https://127.0.0.1:"+app.port;
  if(!app.store.setting("owner"))app.boards.initialize(owner);
  const run=desktopActions(app,{openExternal:async u=>opened.push(u)},async()=>undefined);
  const login=identity=>{
    const token=randomId();
    app.store.put("session",hash(token),{identity,studentOnly:false,signedInAt:Date.now()},60000);
    return token;
  };
  const token=login(owner);
  async function rpc(name,...args) {
    const r=await new Promise((resolve,reject)=>{
      const req=https.request(pilot.origin+"/api/rpc",{method:"POST",agent:false,ca:cert.cert,headers:{
        "Content-Type":"application/json","X-MyPad-Request":"1",Origin:pilot.origin,
        Cookie:"mypad_pilot_session="+token,
      }},res=>{
        let data="";
        res.on("data",chunk=>data+=chunk);
        res.on("error",reject);
        res.on("end",()=>{try{resolve(JSON.parse(data))}catch{reject(Error("RPC failed "+res.statusCode))}});
      });
      req.on("error",reject);
      req.end(JSON.stringify({name,args:[token,...args]}));
    });
    assert.equal(r.ok,true,r.error?.code);
    return r.value;
  }
  async function complete(url,code="test",badState=false) {
    const auth=new URL(url);
    assert.equal(auth.origin+auth.pathname,"https://accounts.google.com/o/oauth2/v2/auth");
    request=auth.searchParams;
    assert.equal(request.get("scope"),scope);
    assert.equal(request.get("code_challenge_method"),"S256");
    assert.equal(request.has("client_secret"),false);
    const callback=new URL(request.get("redirect_uri"));
    assert.equal(callback.hostname,"127.0.0.1");
    callback.searchParams.set("state",badState?"invalid":request.get("state"));
    if(code==="deny")callback.searchParams.set("error","access_denied");
    else callback.searchParams.set("code",code);
    const res=await fetch(callback,{redirect:"error"});
    await res.text();
    return res.status;
  }
  return {run,app,restart,opened,owner,token,rpc,complete,login,setup,requests:()=>calls};
}

for (const provider of ["google","ntpc"]) test("MAC-13 shared teacher Drive access via homepage and launcher "+provider,async t=>{
  const folder=temp(t);
  writeFileSync(join(folder,file),JSON.stringify({installed:example}));
  const {run,app,opened,rpc,complete,token,login,requests,owner,setup}=await classroom(t,provider,folder);
  const before=await rpc("getTeacherDrive");
  assert.equal(before.available,true);
  assert.equal(before.local,true);
  assert.equal(before.connected,false);
  await assert.rejects(app.drive.begin(token,{local:false}),{code:"DRIVE_LOCAL"});
  await assert.rejects(app.drive.begin(login({sub:"student",authProvider:provider}),{local:true}),{code:"FORBIDDEN"});
  const {url}=await rpc("beginTeacherDrive","connect");
  assert.equal(await complete(url,"test",true),400);
  assert.equal(requests(),0);
  assert.equal(await complete(url),200);
  assert.equal(requests(),2);
  assert.equal((await run("driveStatus")).email,"files@example.test");
  assert.equal((await rpc("getTeacherDrive")).account.email,"files@example.test");
  const sealed=app.store.record("teacher-drive-grant",hash(owner.sub));
  assert.ok(sealed && !sealed.includes("synthetic-refresh"));
  assert.ok(setup.vault.decrypt(sealed).includes("synthetic-refresh"));
  assert.doesNotMatch(JSON.stringify(await rpc("getTeacherDrive")),/synthetic-|client_secret|accessToken|refreshToken/);
  await run("driveAuthorize","files@example.test");
  assert.equal(await complete(opened.pop(),"deny"),400);
  assert.equal((await rpc("getTeacherDrive")).connected,true);
  await run("driveDisconnect","files@example.test");
  assert.equal((await rpc("getTeacherDrive")).connected,false);
  await run("driveAuthorize","");
  assert.equal(await complete(opened.pop(),"offline"),400);
  assert.equal((await rpc("getTeacherDrive")).connected,false);
  assert.match((await run("driveExportZip","","")).name,/^MyPad-.*\.zip$/);
  await run("driveAuthorize","");
  assert.equal(await complete(opened.pop()),200);
  assert.equal((await rpc("getTeacherDrive")).connected,true);
  await rpc("disconnectTeacherDrive");
  assert.equal((await run("driveStatus")).email,"");
  const stale=await rpc("beginTeacherDrive","connect");
  app.store.remove("session",hash(token));
  assert.equal(await complete(stale.url),400);
  assert.equal((await run("driveStatus")).email,"");
});

test("MAC-13 WebKit teacher home connects Drive with a user click and reopens encrypted authorization",async t=>{
  const dir=temp(t);
  writeFileSync(join(dir,file),JSON.stringify({installed:example}));
  const {rpc,complete,restart}=await classroom(t,"google",dir);
  const browser=await webkit.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage();
  page.setDefaultTimeout(6000);
  const web=join(appRoot,"base/board/src/web");
  await page.route("**/*",route=>route.abort());
  await page.setContent(readFileSync(join(web,"Index.html"),"utf8").replace(/<script[^>]*>[\s\S]*?<\/script>/gi,""));
  const code=readFileSync(join(web,"teacher-drive-client.js"),"utf8");
  await page.addScriptTag({content:code.replace("export function setupTeacherDrive","function setupTeacherDrive")});
  await page.exposeFunction("driveRpc",(name,_token,...args)=>name==="resumeLogin"?{identity:{}}:rpc(name,...args));
  await page.evaluate(async()=>{
    for(const name of ["teacherHome","homeTeacherDrive"]){
      for(let el=document.getElementById(name);el;el=el.parentElement)el.hidden=false;
    }
    window.open=()=>({location:{replace:url=>window.target=url},close(){}});
    window.drivePanel=setupTeacherDrive({api:window.driveRpc,context:()=>({token:"fake",identity:{}}),onIdentity(){}});
    await window.drivePanel.syncHome(true);
  });
  const button=page.locator("#homeDriveAuthorize");
  assert.equal(await button.isEnabled(),true);
  assert.equal(await page.evaluate(()=>!!window.target),false);
  await button.click();
  await page.waitForFunction(()=>!!window.target);
  assert.equal(await complete(await page.evaluate(()=>window.target)),200);
  await page.waitForFunction(()=>document.getElementById("teacherDriveAccount").textContent.includes("files@example.test"));
  assert.equal(await page.locator("#homeDriveSetup").isHidden(),true);
  const again=await restart();
  assert.equal((await again.run("driveStatus")).email,"files@example.test");
  assert.equal((await again.rpc("getTeacherDrive")).connected,true);
  assert.equal(again.requests(),0);
});
