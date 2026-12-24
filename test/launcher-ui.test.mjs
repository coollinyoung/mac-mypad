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
import { controller } from "../.work/mac/desktop/service.mjs";

const { webkit } = createRequire(new URL("../.work/upstream/package.json", import.meta.url))("playwright");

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
    if (cmd === "scan") return {rows:[row], accessMode:"dynv6", lanAccepted:true, local:true, boardCount:1};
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
  assert.equal(await page.isHidden("#safariHelp"),true);
  await click("openChrome");
  await page.click("#navData");
  await click("padSave");
  await click("padLoad");
  assert.deepEqual(opened.slice(1), [["default",url], ["com.apple.Safari",url],
    ["com.google.Chrome",url], ["default",url+"&vault=save"], ["default",url+"&vault=load"]]);
  assert.deepEqual(errors, []);
});

test("first teacher can open the IP class invitation while student sharing stays hidden", async t => {
  const directory = await mkdtemp(join(tmpdir(), "mypad-class-"));
  const host = controller({directory, simulate:"classroom", base:resolve(".work/mac"), notify:()=>{},
    crypto:{isEncryptionAvailable:()=>true, encryptString:s=>Buffer.from(s), decryptString:b=>b.toString()}});
  t.after(async () => {
    await host.stop();
    await rm(directory, {recursive:true, force:true});
  });
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({viewport:{width:1160,height:840}});
  page.setDefaultTimeout(10000);
  const targets = [];
  await page.exposeFunction("pilotCall", async (cmd, value) => {
    if (cmd === "scan") return host.scan();
    if (cmd === "start") return host.start(value, "");
    return launchBoard(host, {action:value, open:async url=>targets.push(url)}, cmd !== "openBoard");
  });
  await page.addInitScript(() => {
    window.pilot = {call:(...args)=>window.pilotCall(...args), change:()=>{}};
  });
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  await page.check("#ip input");
  await page.click("#start");
  await page.waitForSelector("#firstTeacher:visible");
  await page.click("#navHttps");
  await page.click("#trust");
  await page.waitForSelector("#trust:enabled");
  assert.match(await page.innerText("#trustState"), /未能確認/);
  assert.equal(targets.length, 0);
  await page.click("#navHome");
  await page.click("#openBoard");
  await page.waitForSelector("#openBoard:enabled");
  assert.equal(await page.isHidden("#error"), true);
  assert.match(await page.innerText("#notice"), /憑證警告/);
  assert.equal(await page.isHidden("#shareQr"), true);
  assert.equal(await page.isHidden("#shareLink"), true);
  assert.equal(targets.length, 1);
  assert.ok(targets[0] === host.connectionURL());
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

test("Safari IP recovery keeps the class live until confirmation, then only prepares the dedicated address", async t => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({viewport:{width:760,height:610}});
  page.setDefaultTimeout(3500);
  let row = {ip:"192.168.20.8", name:"en0", bits:24};
  const calls = [];
  let dedicated = false;
  await page.exposeFunction("pilotCall", async (cmd, param, _ipad, _managed, mode, consent) => {
    calls.push([cmd,param]);
    if(cmd==="scan") return {rows:[row],local:true,accessMode:"invite",lanAccepted:false};
    if(cmd==="start") {
      dedicated = mode==="dynv6" && consent===true;
      return {origin:dedicated ? "https://test.invalid:8943" : "https://"+row.ip+":8943",
        publicTLS:dedicated,local:true,classroom:true,firstTeacher:true,
        board:"data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="};
    }
    if(cmd==="openBoard") return {opened:true,trusted:dedicated};
    return {};
  });
  await page.addInitScript(() => {
    window.pilot={call:(...args)=>window.pilotCall(...args),change:f=>{window.pushNotification=f}};
  });
  await page.goto(pathToFileURL(".work/mac/desktop/index.html").href);
  const click = async id => {
    await page.click("#"+id);
    await page.waitForSelector("#openBoard:enabled",{state:"attached"});
  };
  await click("launch");
  await page.waitForSelector("#safariHelp:visible");
  assert.match(await page.innerText("#safariHelp"),/Safari/);
  assert.equal(await page.isHidden("#shareQr"),true);
  await page.click("#prepareDedicated");
  await page.click("#confirm button[value=cancel]");
  await page.click("#browserOptions summary");
  await click("openChrome");
  assert.equal(calls.some(([cmd])=>cmd==="stop"),false);
  assert.deepEqual(calls.at(-1),["openBoard","chrome"]);
  await page.click("#prepareDedicated");
  await page.click("#confirmYes");
  await page.waitForSelector("#enrollment:visible");
  assert.equal(await page.inputValue("#accessMode"),"dynv6");
  assert.equal(await page.isChecked("#lanConsent"), false);
  assert.ok(await page.isDisabled("#launch"));
  assert.equal(await page.isHidden("#safariHelp"),true);
  assert.deepEqual(calls.filter(([cmd])=>["stop","start"].includes(cmd)).map(([cmd])=>cmd), ["start","stop"]);
  // Synthetic IPC only. No external service or public DNS is used.
  await page.check("#lanConsent");
  await click("start");
  await click("openSafari");
  assert.equal(dedicated,true);
  assert.deepEqual(calls.at(-1),["openBoard","safari"]);
  assert.equal(await page.isHidden("#safariHelp"),true);
  assert.equal(await page.isHidden("#shareQr"),true);
  await click("stop");
  await page.selectOption("#accessMode","invite");
  await click("launch");
  await page.click("#prepareDedicated");
  row={...row, ip:"192.168.20.9"};
  await page.click("#confirmYes");
  await page.waitForSelector("#setup:visible");
  assert.equal(await page.inputValue("#accessMode"),"invite");
  assert.ok(await page.isDisabled("#launch"));
  await page.check("#ip input");
  await click("launch");
  await page.evaluate(()=>window.pushNotification({offline:true}));
  assert.equal(await page.isHidden("#safariHelp"),true);
  row = {...row,hotspot:true};
  await click("scan");
  await click("launch");
  assert.equal(await page.isVisible("#safariHelp"),true);
  assert.equal(await page.isHidden("#prepareDedicated"),true);
});
