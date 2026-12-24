import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {createRequire} from "node:module";
import {join} from "node:path";
import {mkdtemp, readFile, readdir, rm, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {pathToFileURL} from "node:url";
import {macUpdates, newer} from "../.work/mac/desktop/mac-updates.mjs";

const {webkit} = createRequire(new URL("../.work/upstream/package.json",import.meta.url))("playwright");
const base = "https://github.com/coollinyoung/mac-mypad/releases";
const cdn = "https://release-assets.githubusercontent.com/github-production-release-asset/1509588338/";
const tag = base + "/tag/v1.0.52";
const file = "MyPad-macOS-1.0.52-universal.dmg";
const data = Buffer.from("test-image");
const digest = createHash("sha256").update(data).digest("hex");
const redirect = location => new Response(null,{status:302,headers:{location}});
async function fixture(t, opts={}) {
  const cache = await mkdtemp(join(tmpdir(),"myp-update-"));
  t.after(()=>rm(cache,{recursive:true,force:true}));
  const events=[];
  const fetcher = async (url, options) => {
    assert.equal(options.redirect,"manual");
    if (url===base+"/latest") return redirect(opts.tag || tag);
    if (url===base+"/download/v1.0.52/"+file+".sha256") return redirect(opts.target || cdn+"sum");
    if (url===cdn+"sum") return new Response(opts.sum || digest+"  "+file+"\n");
    if (url===base+"/download/v1.0.52/"+file) return redirect(cdn+"image");
    assert.equal(url,cdn+"image");
    if (opts.wait) return new Promise((_,reject)=>{
      options.signal.addEventListener("abort",()=>reject(Error("cancelled")));
      opts.wait();
    });
    return new Response(opts.bytes || data,{headers:{"Content-Length":String(data.length)}});
  };
  const act=macUpdates({cache,current:"1.0.51",fetcher,progress:n=>events.push(n),mark:()=>events.push("mark"),
    verify:()=>{events.push("verify"); if(opts.badImage) throw Error("bad");},
    stop:()=>{events.push("stop"); if(opts.busy) throw Error("busy");},
    open:f=>{assert.equal(f,join(cache,file));events.push("open");if(opts.blocked) throw Error("blocked");},
    confirm:async()=>!opts.cancel,quit:()=>events.push("quit"),
    reveal:(folder,f)=>events.push([folder,f])});
  return {act,cache,events};
}
test("numeric versions, no reinstall or downgrade", async t=>{
  assert.ok(newer("1.0.100","1.0.99"));
  assert.ok(!newer("1.0.9","1.0.52"));
  for (const v of ["1.0.51","1.0.50"]) {
    const {act}=await fixture(t,{tag:base+"/tag/v"+v});
    assert.equal((await act("macCheck")).available,false);
    assert.ok((await act("macInstall")).error);
  }
});
test("reject other sources, drafts, paths, malformed sums and foreign filenames",async t=>{
  for (const opts of [{tag:tag+"-beta"},{tag:tag+"/x"},{tag:"https://example.org/v1.0.52"},
    {target:cdn.replace("1509588338","456")},{target:cdn.replace("https:","http:")},
    {sum:digest+"  foo.dmg"},{sum:"bad"},{sum:"0".repeat(260)}]) {
    const {act}=await fixture(t,opts);
    const r=await act("macCheck");
    assert.ok(r.error);
    assert.doesNotMatch(r.error,/github|https|mac-mypad/i);
    assert.ok((await act("macDownload")).error);
  }
});
test("download, Finder, cancel install, reuse verified cache, confirm, stop before handing off",async t=>{
  const opts={cancel:true};
  const {act,events,cache}=await fixture(t,opts);
  assert.ok((await act("macCheck")).available);
  assert.ok((await act("macDownload")).ready);
  assert.deepEqual(await readFile(join(cache,file)),data);
  await act("macFolder");
  assert.ok((await act("macInstall")).cancelled);
  assert.deepEqual(events,[100,"mark",[cache,join(cache,file)]]);
  assert.ok((await act("macCheck")).ready);
  opts.cancel=false;
  assert.ok((await act("macInstall")).opened);
  assert.deepEqual(events.slice(-4),["verify","stop","open","quit"]);
});
test("truncated or corrupt DMG cannot stop teaching or leave partial files",async t=>{
  for(const bytes of ["short","test-imagX"]) {
    const {act,events,cache}=await fixture(t,{bytes});
    await act("macCheck");
    assert.ok((await act("macDownload")).error);
    assert.deepEqual(await readdir(cache),[]);
    assert.ok((await act("macInstall")).error);
    assert.ok(!events.includes("stop"));
  }
});
test("tampering and failed image checks are detected before stopping the host",async t=>{
  for(const badImage of [false,true]) {
    const {act,events,cache}=await fixture(t,{badImage});
    await act("macCheck");await act("macDownload");
    if(!badImage) await writeFile(join(cache,file),"changed");
    assert.ok((await act("macInstall")).error);
    assert.ok(!events.includes("stop"));
  }
});
test("cancel pending download and reject concurrent actions, then retry",async t=>{
  let started;
  const waiting=new Promise(resolve=>{started=resolve;});
  const opts={wait:started};
  const {act,events}=await fixture(t,opts);
  await act("macCheck");
  const result=act("macDownload");
  await waiting;
  assert.ok((await act("macInstall")).error);
  await act("macCancel");
  assert.ok((await result).cancelled);
  assert.deepEqual(events,[]);
  opts.wait=null;
  assert.ok((await act("macDownload")).ready);
});
test("busy backup prevents installation, failed Finder handoff does not exit",async t=>{
  const opts={busy:true};
  const {act,events}=await fixture(t,opts);
  await act("macCheck");await act("macDownload");
  assert.ok((await act("macInstall")).error);
  assert.ok(!events.includes("open"));
  opts.busy=false;
  opts.blocked=true;
  assert.ok((await act("macInstall")).stopped);
  assert.ok(!events.includes("quit"));
});
test("WebKit launcher at minimum size uses both entries, offline retry and explicit install",async t=>{
  const browser=await webkit.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:760,height:610}});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const {act,events}=await fixture(t);
  let offline=true;
  await page.exposeFunction("requestMac",async cmd=>{
    if(cmd==="scan") return {rows:[],launcherVersion:"1.0.51"};
    if(cmd==="macCheck"&&offline) {offline=false;return {error:"離線"};}
    if(cmd.startsWith("mac")) return act(cmd);
    return {};
  });
  await page.addInitScript(()=>{window.pilot={call:window.requestMac,change:()=>{}};});
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  await page.click("#navUpdates");
  await page.waitForSelector("#Updates #macCurrent:has-text('1.0.51')");
  await page.click("#macCheck");
  await page.waitForSelector("#updateStatus:has-text('離線')");
  await page.click("#navData");
  await page.click("#dataCheck");
  await page.click("#macDownload");
  await page.waitForSelector("#updateStatus:has-text('SHA-256')");
  assert.ok(await page.isVisible("#macInstall"));
  assert.equal(await page.innerText("#macLatest"),"v1.0.52");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.click("#macInstall");
  await page.waitForSelector("#updateStatus:has-text('已開啟 DMG')");
  assert.deepEqual(events.slice(-3),["stop","open","quit"]);
  assert.deepEqual(errors,[]);
});
