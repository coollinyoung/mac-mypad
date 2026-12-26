import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { X509Certificate } from "node:crypto";
import { request } from "node:https";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { launchBoard } from "../.work/mac/desktop/launcher.mjs";
import { controller, qr, copyConnectionURL } from "../.work/mac/desktop/service.mjs";
import { createClassroom } from "../.work/mac/pilot/classroom.mjs";

const reference = createRequire(new URL("../.work/upstream/package.json", import.meta.url));
const { webkit } = reference("playwright");
const jsQR = reference("jsqr");
const { PNG } = reference("pngjs");

test("staged Mac UI opens from both buttons, retries, and preserves backup links", async t => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({viewport:{width:760, height:610}});
  page.setDefaultTimeout(5000);
  const errors = [], opened = [];
  page.on("pageerror", e => errors.push(e.message));
  const row = {name:"en0", ip:"10.0.0.2", bits:24};
  const name = "mp-"+"b".repeat(24)+".mypad.dns.army";
  const origin = "https://"+name+":8943";
  const url = origin+"/class#"+"x".repeat(43);
  const info = {name, origin, ip:row.ip, publicTLS:true, expiry:Date.now()+60000};
  const host = {activeCertificate:()=>info, connectionURL:()=>url};
  let fail = false;
  await page.exposeFunction("pilotCall", async (cmd, value) => {
    if (cmd === "scan") return {rows:[row], accessMode:"dynv6", local:true, boardCount:1};
    if (cmd === "start") return {...info, url, local:true, firstTeacher:true, classroom:true, boardCount:1,
      board:"data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="};
    if (cmd === "openBoard") {
      const dispatch = async (app, target) => {
        if (fail) throw Error(target);
        opened.push([app, target]);
      };
      try {
        return await launchBoard(host, {action:value, open:target=>dispatch("default",target),
          run:(_,args)=>dispatch(args[1],args.at(-1))});
      } catch (e) { return {error:e.message}; }
    }
    return {};
  });
  await page.addInitScript(() => {
    window.pilot = {call:(...args)=>window.pilotCall(...args), change:()=>{}};
  });
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  const click = async id => {
    await page.click("#"+id);
    await page.waitForSelector("#openBoard:enabled", {state:"attached"});
  };
  await click("start");
  assert.deepEqual(opened, []);
  await page.click("#stop");
  await click("launch");
  assert.deepEqual(opened, [["default",url]]);
  fail = true;
  await click("openBoard");
  assert.match(await page.innerText("#error"), /瀏覽器/);
  assert.doesNotMatch(await page.innerText("#error"), /class#/);
  fail = false;
  await click("openBoard");
  assert.equal(await page.isHidden("#error"), true);
  await page.click("#browserOptions summary");
  await click("openSafari");
  assert.equal(await page.locator("#safariHelp,#accessMode,#managed,#trust").count(),0);
  await click("openChrome");
  await page.click("#navData");
  await click("padSave");
  await click("padLoad");
  assert.deepEqual(opened.slice(1), [["default",url], ["com.apple.Safari",url],
    ["com.google.Chrome",url], ["default",url+"&vault=save"], ["default",url+"&vault=load"]]);
  assert.deepEqual(errors, []);
});

test("isolated loopback packaging fixture accepts the first teacher invitation and preserves data on stop", async t => {
  const directory = await mkdtemp(join(tmpdir(), "mypad-class-"));
  const host = controller({directory, simulate:"classroom", base:resolve(".work/mac"), notify:()=>{},
    crypto:{isEncryptionAvailable:()=>true, encryptString:s=>Buffer.from(s), decryptString:b=>b.toString()}});
  t.after(async () => {
    await host.stop();
    await rm(directory, {recursive:true, force:true});
  });
  // Hidden loopback packaging fixture only. No IP option is exposed by the Mac UI.
  const row=(await host.scan()).rows[0];
  const room=await host.start(row,"");
  assert.ok(room.firstTeacher);
  const targets=[];
  await launchBoard(host,{open:async url=>targets.push(url)});
  assert.equal(targets.length,1);
  assert.ok(targets[0]===host.connectionURL());
  const link = new URL(targets[0]);
  assert.equal(link.pathname, "/class");
  assert.equal(link.hash.length, 44);
  // Exchange only the synthetic loopback invitation. Verify TLS with this isolated classroom's CA.
  const ca = new X509Certificate(Buffer.from(host.activeCertificate().der,"base64")).toString();
  const visit = (path, method, headers) => new Promise((resolve, reject) => {
    const req = request(link.origin + path, {ca, method, headers, agent:false, timeout:5000}, res => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("end", () => resolve({status:res.statusCode, headers:res.headers, body}));
    });
    req.on("timeout", () => req.destroy(Error("loopback timed out")));
    req.on("error", reject);
    req.end();
  });
  assert.equal((await visit(link.pathname, "GET")).status, 200);
  const entry = await visit(link.pathname, "POST", {Origin:link.origin,"X-MyPad-Class":link.hash.slice(1)});
  assert.equal(entry.status, 204);
  const cookie = entry.headers["set-cookie"][0].split(";")[0];
  const home = await visit("/?view=home", "GET", {cookie});
  assert.equal(home.status, 200);
  assert.ok(home.body.includes('id="loginPanel"'));
  const before = host.dataDirectory();
  await host.stopForUpdate();
  assert.equal(host.running(),false);
  assert.equal(host.dataDirectory(),before);
  assert.equal(host.inventory().boardCount,1);
});

test("only the dedicated hostname is available, including after migration and failed issuance",async t=>{
  const browser=await webkit.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:760,height:610}});
  page.setDefaultTimeout(4500);
  const errors=[],calls=[];
  page.on("pageerror",e=>errors.push(e.message));
  let row={name:"en0",ip:"192.168.10.8",bits:24},local=true;
  const name="mp-"+"b".repeat(24)+".mypad.dns.army";
  const origin="https://"+name+":8943";
  let fail=true;
  await page.exposeFunction("pilotCall",async(cmd,...args)=>{
    if(cmd==="scan")return {rows:[row],local,accessMode:"original",managed:true};
    if(cmd==="start"){
      calls.push(args);
      if(fail)return {error:"專屬網址無法驗證"};
      return {local:true,publicTLS:true,origin,name,firstTeacher:true,classroom:true,
        url:origin+"/class#"+"x".repeat(43),board:"data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="};
    }
    return {};
  });
  await page.addInitScript(()=>{window.pilot={call:window.pilotCall,change:cb=>window.notify=cb}});
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  await page.check("#ip input");
  assert.equal(await page.locator("#accessMode,#managed,#profile,#trust,#file,#refresh").count(),0);
  assert.doesNotMatch(await page.innerText("#setup"),/Let.s Encrypt|訂戶協議/);
  assert.equal(await page.locator("#lanConsent,#lanTerms,#publicMode").count(),0);
  assert.ok(await page.isEnabled("#launch") && await page.isEnabled("#start"));
  await page.waitForSelector("#start:enabled");
  await page.click("#start");
  await page.waitForSelector("#error:visible");
  assert.match(await page.innerText("#error"),/專屬網址/);
  assert.equal(await page.inputValue("#connectionUrl"),"");
  assert.ok(await page.isHidden("#live"));
  fail=false;
  await page.waitForSelector("#start:enabled");
  await page.click("#start");
  await page.waitForSelector("#live:visible");
  assert.ok(await page.isHidden("#shareQr") && await page.isHidden("#shareLink"));
  assert.equal(await page.innerText("#origin"),origin);
  assert.equal(calls.length,2);
  for(const args of calls)assert.deepEqual(args.slice(1),["",false,"dynv6"]);
  await page.click("#navHttps");
  assert.match(await page.innerText("#Https"),/Let.s Encrypt/);
  await page.evaluate(()=>window.notify({offline:true}));
  assert.equal(await page.inputValue("#connectionUrl"),"");
  assert.equal(await page.getAttribute("#board","src"),null);
  for(const props of [{hotspot:true},{restricted:true},{}]){
    row={...row,hotspot:false,restricted:false,...props};
    local=!!(row.hotspot||row.restricted);
    await page.reload();
    await page.waitForSelector("#ip input",{state:"attached"});
    assert.ok(await page.isDisabled("#start") && await page.isDisabled("#launch"));
    assert.ok(await page.isHidden("#lanConsent"));
  }
  assert.deepEqual(errors,[]);
});

test("Mac network switching retains the dedicated hostname, rotates the invitation and copies the actual QR",async t=>{
  const browser=await webkit.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage();
  page.setDefaultTimeout(5000);
  const wifi={name:"en0",ip:"192.168.10.8",bits:24},wire={name:"en1",ip:"10.0.0.5",bits:24};
  const name="mp-"+"e".repeat(24)+".mypad.dns.army";
  const origin="https://"+name+":8943";
  let rows=[wifi,wire],url,clipboard,locked=false;
  await page.exposeFunction("pilotCall",async(cmd,selected,ipad,managed,mode)=>{
    if(cmd==="scan") return {rows,registered:true,local:true};
    if(cmd==="start"){
      assert.equal(managed,false);
      assert.equal(mode,"dynv6");
      url=createClassroom(origin).url;
      return {name,origin,url,board:await qr(url),adapter:selected.name,classroom:true,publicTLS:true,
        expiry:Date.now()+86400000,firstTeacher:false,code:"000000"};
    }
    if(cmd==="copyUrl")return copyConnectionURL({connectionURL:()=>url},{writeText(value){
      if (locked) throw Error("busy");
      clipboard=value;
    }});
    if(cmd==="stop") url=undefined;
    return {};
  });
  await page.addInitScript(()=>{window.pilot={call:window.pilotCall,change:()=>{}}});
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  await page.waitForSelector("#ip input");
  assert.ok(await page.isDisabled("#start"));
  for(const width of [760,940,1100]){
    await page.setViewportSize({width,height:840});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await page.check('#ip input[value="'+wifi.ip+'"]');
  await page.click("#start");
  await page.waitForSelector("#shareQr:visible");
  await page.click("#copyUrl");
  await page.waitForSelector('#copyUrl:has-text("已複製")');
  const image=await page.getAttribute("#board","src");
  const png=PNG.sync.read(Buffer.from(image.split(",")[1],"base64"));
  const invitation=jsQR(new Uint8ClampedArray(png.data),png.width,png.height)?.data;
  assert.ok(invitation===url && clipboard===url && url.startsWith(origin+"/class#"));
  locked=true;
  await page.click("#copyUrl");
  await page.waitForSelector('#notice:has-text("⌘C")');
  assert.equal(await page.evaluate(()=>document.getElementById("connectionUrl").selectionEnd),url.length);
  await page.click("#switchAdapter");
  await page.click("#confirm button[value=cancel]");
  assert.ok(url===invitation);
  rows=[wire];
  await page.click("#switchAdapter");
  await page.click("#confirmYes");
  await page.waitForSelector("#setup:visible");
  await page.waitForSelector('#selectionHint:has-text("重新選擇")');
  assert.equal(await page.inputValue("#connectionUrl"),"");
  assert.ok(await page.isDisabled("#start"));
  await page.check("#ip input");
  await page.click("#start");
  await page.waitForSelector("#shareQr:visible");
  assert.ok(url!==invitation && url.startsWith(origin+"/class#"));
  assert.match(await page.innerText("#network"),/en1/);
});

test("換網卡後直接啟動，等待秒數跨步驟持續，取消停止且重試歸零",async t=>{
  const browser=await webkit.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:910,height:680}});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.clock.install();
  await page.addInitScript(()=>{
    const row={ip:"192.168.1.4",name:"Wi-Fi",bits:24};
    let finish;
    window.pilot={
      change:handler=>window.progress=handler,
      call:async cmd=>{
        if(cmd==="scan")return {rows:[row,{name:"Ethernet",ip:"8.8.4.4",publicAddress:true,bits:24}],local:true,registered:true};
        if(cmd==="start")return new Promise(resolve=>{finish=resolve});
        if(cmd==="cancelDNS")finish({error:"已取消等待。"});
        return {};
      }
    };
  });
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  assert.equal(await page.locator("#lanConsent,#lanTerms,#enrollment,#publicMode,aside #state").count(),0);
  assert.ok(await page.isVisible("#setup .config #startup"));
  assert.ok(await page.isHidden("#waitTime"));
  for(const index of [0,1]){
    await page.locator("#ip input").nth(index).check();
    await page.click(index ? "#launch" : "#start");
    assert.equal(await page.innerText("#waitTime"),"已等待 0 秒");
    await page.clock.fastForward(3100);
    await page.evaluate(()=>window.progress({startup:"waiting",seconds:70}));
    assert.match(await page.innerText("#startupText"),/DNS.*70 秒/);
    assert.equal(await page.getAttribute("#startup","data-phase"),"waiting");
    assert.equal(await page.innerText("#waitTime"),"已等待 3 秒");
    await page.clock.fastForward(2000);
    assert.equal(await page.innerText("#waitTime"),"已等待 5 秒");
    await page.click("#cancelDNS");
    await page.waitForSelector("#start:enabled");
    assert.match(await page.innerText("#startupText"),/已取消/);
    assert.equal(await page.getAttribute("#startup","data-phase"),"idle");
    await page.clock.fastForward(2100);
    assert.equal(await page.innerText("#waitTime"),"已等待 5 秒");
  }
  assert.deepEqual(errors,[]);
});

async function offlinePanel(t) {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 760, height: 610 } });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  t.after(() => assert.deepEqual(errors, []));
  await page.clock.install();
  await page.addInitScript(() => {
    window.rows = [{ name: "Wi-Fi", ip: "192.168.1.4", bits: 24 }];
    window.starts = window.opens = 0;
    window.pilot = {
      change: cb => window.notify = cb,
      call: async cmd => {
        if (cmd === "scan") return window.rows
          ? { rows: window.rows, local: true, registered: true }
          : { error: "無法偵測網卡" };
        if (cmd === "start") {
          window.starts++;
          return new Promise(resolve => {
            window.finish = () => resolve({
              publicTLS: true, classroom: true, firstTeacher: true,
              origin: "https://teacher.invalid", url: "https://teacher.invalid/class#test",
              board: "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
            });
          });
        }
        if (cmd === "openBoard") {
          window.opens++;
          return new Promise(resolve => window.finishOpen = resolve);
        }
        return {};
      }
    };
  });
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  await page.waitForSelector("#start:enabled");
  return page;
}

test("NET-05 運作中斷線清除綠燈與秒數，重新偵測有效網卡後才可手動啟動", async t => {
  const page = await offlinePanel(t);
  await page.click("#start");
  await page.clock.fastForward(5100);
  assert.equal(await page.innerText("#waitTime"), "已等待 5 秒");
  await page.evaluate(() => window.finish());
  await page.waitForSelector("#stop:enabled");
  assert.equal(await page.getAttribute("#startup", "data-phase"), "ready");
  await page.evaluate(() => window.notify({ offline: true }));
  assert.equal(await page.getAttribute("#startup", "data-phase"), "error");
  assert.match(await page.innerText("#startupText"), /已停止.*重新偵測/);
  assert.ok(await page.isHidden("#waitTime") && await page.isHidden("#cancelDNS"));
  assert.equal(await page.textContent("#waitTime"), "");
  assert.equal(await page.inputValue("#connectionUrl"), "");
  assert.equal(await page.getAttribute("#board", "src"), null);
  assert.equal(await page.locator("#ip input").count(), 0);
  assert.ok(await page.isDisabled("#launch") && await page.isDisabled("#start"));
  await page.click("#navData");
  await page.click("#navHome");
  assert.match(await page.innerText("#startupText"), /已停止/);
  for (const rows of [null, [], [{ name: "Ethernet", ip: "192.168.1.5", bits: 24 }]]) {
    await page.evaluate(rows => { window.rows = rows; }, rows);
    await page.click("#scan");
    assert.ok(await page.isDisabled("#launch") && await page.isDisabled("#start"));
    assert.ok(await page.isHidden("#waitTime"));
  }
  await page.check("#ip input");
  assert.equal(await page.getAttribute("#startup", "data-phase"), "idle");
  assert.equal(await page.evaluate(() => window.starts), 1);
  assert.ok(await page.isEnabled("#launch") && await page.isEnabled("#start"));
  await page.click("#launch");
  assert.equal(await page.innerText("#waitTime"), "已等待 0 秒");
  await page.evaluate(() => window.finish());
  await page.waitForSelector("#live:visible");
  await page.evaluate(() => window.notify({ offline: true, restricted: true }));
  await page.waitForSelector("#scan:enabled");
  await page.evaluate(() => window.finishOpen({ error: "遲到的瀏覽器回覆" }));
  assert.match(await page.innerText("#error"), /公網授權/);
  assert.equal(await page.getAttribute("#startup", "data-phase"), "error");
  assert.ok(await page.isHidden("#waitTime"));
});

test("NET-05 等待期間停板，遲到的啟動結果不得覆蓋新狀態或開啟登入", async t => {
  const page = await offlinePanel(t);
  await page.click("#launch");
  await page.evaluate(() => window.notify({ startup: "waiting", seconds: 70 }));
  assert.ok(await page.isVisible("#cancelDNS"));
  await page.evaluate(() => window.notify({ offline: true }));
  await page.clock.fastForward(6000);
  assert.ok(await page.isHidden("#waitTime") && await page.isHidden("#cancelDNS"));
  assert.equal(await page.textContent("#waitTime"), "");
  await page.click("#scan");
  await page.waitForSelector("#start:enabled");
  await page.evaluate(() => window.finish());
  assert.equal(await page.evaluate(() => window.opens), 0);
  assert.equal(await page.getAttribute("#startup", "data-phase"), "idle");
  assert.ok(await page.isHidden("#live") && await page.isEnabled("#launch"));
});
