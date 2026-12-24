import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { controller } from "../.work/mac/desktop/service.mjs";
import { launchBoard } from "../.work/mac/desktop/launcher.mjs";
import { issue, inspect } from "../.work/mac/desktop/tls.mjs";
import { macTrust } from "../.work/mac/desktop/trust.mjs";
import { X509Certificate } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

test("macOS evaluates the actual HTTPS leaf for this IP without adding a trusted root", async () => {
  const ip = "192.168.20.8";
  const material = await issue(ip);
  const info = {...inspect(material, ip), ip, serverCert: material.cert};
  let file, calls = 0;
  const verify = async (cmd, args) => {
    calls++;
    assert.equal(cmd, "/usr/bin/security");
    file = args.at(-1);
    assert.deepEqual(args, ["verify-cert", "-L", "-p", "ssl", "-n", ip, "-c", file]);
    assert.deepEqual(await readFile(file), new X509Certificate(material.cert).raw);
  };
  assert.equal(await macTrust(info, verify), true);
  assert.equal(calls, 1);
  await assert.rejects(readFile(file), {code:"ENOENT"});
  assert.equal(await macTrust(info, async () => {throw Error("untrusted")}), false);
  for (const change of [{ip:"192.168.20.9"}, {serverCert:material.ca}, {serverCert:(await issue(ip)).cert}])
    await assert.rejects(macTrust({...info,...change}, verify), /HTTPS/);
  assert.equal(calls, 1);
  if (process.platform === "darwin") {
    // Only this isolated command sees the temporary CA. Never import into Keychain.
    assert.equal(await macTrust(info), false);
    const dir = await mkdtemp(join(tmpdir(), "mypad-ssl-check-"));
    try {
      const root = join(dir, "test-ca.cer");
      await writeFile(root, new X509Certificate(material.ca).raw, {flag:"wx",mode:0o600});
      const isolated = (cmd, args) => execFileSync(cmd, [...args,"-r",root], {timeout:8000,stdio:"pipe"});
      assert.equal(await macTrust(info, isolated), true);
      assert.equal(await macTrust(info), false);
      console.log("macOS SSL policy verified with isolated anchor, system trust unchanged");
    } finally {
      await rm(dir,{recursive:true,force:true});
    }
  }
});

const name = "mp-" + "c".repeat(24) + ".mypad.dns.army";
const origin = "https://" + name + ":8943";
const ip = "10.0.0.2";
const invitation = "/class#" + "x".repeat(43);
const home = "https://" + ip + ":8943/?view=home";
function fixture(publicTLS = true, url = origin + invitation) {
  const info = { ip, publicTLS, expiry: Date.now() + 60000, origin, name };
  return { activeCertificate: () => info, connectionURL: () => url };
}

test("isolated loopback smoke test checks local HTTPS without claiming system trust", async t => {
  const directory = await mkdtemp(join(tmpdir(), "mypad-launch-"));
  const host = controller({directory, simulate:"fresh", base:resolve(".work/mac"), notify:()=>{},
    crypto:{isEncryptionAvailable:()=>true, encryptString:s=>Buffer.from(s), decryptString:b=>b.toString()}});
  t.after(async () => {
    await host.stop();
    await rm(directory, {recursive:true, force:true});
  });
  const room = await host.start((await host.scan()).rows[0], "");
  const opened = [];
  const options = {open:async url=>opened.push(url)};
  assert.deepEqual(await launchBoard(host, options, true), {trusted:false, opened:false});
  assert.equal(opened.length, 0);
  assert.deepEqual(await launchBoard(host, options), {trusted:false, opened:true});
  assert.deepEqual(opened, [room.url]);
  const info = host.activeCertificate();
  assert.ok(new X509Certificate(info.serverCert).checkIP(info.ip));
  assert.equal(room.serverCert, undefined);
  const wrong = {...info, fingerprint:"mismatch"};
  await assert.rejects(launchBoard({...host, activeCertificate:()=>wrong}, options), /憑證/);
  const other = {...info,...inspect(await issue(info.ip), info.ip)};
  await assert.rejects(launchBoard({...host, activeCertificate:()=>other}, options), /HTTPS/);
  await host.stop();
  await assert.rejects(launchBoard(host, options), /尚未啟動/);
  assert.equal(opened.length, 1);
});

test("default browser receives only the dedicated invitation and vault links", async () => {
  for (const url of [home,"https://"+ip+":8943"+invitation])
    await assert.rejects(launchBoard(fixture(false,url),{open:assert.fail}),/專屬網址/);
  const url = origin+invitation;
    for (const action of [undefined, "save", "load"]) {
      const opened = [];
      await launchBoard(fixture(true, url), {
        action,
        open: async target => opened.push(target), run: async () => assert.fail("duplicate dispatch")
      });
      assert.deepEqual(opened, [url + (action ? "&vault=" + action : "")]);
    }
});

test("native fallback and explicit Safari or Chrome use only fixed macOS handlers", async () => {
  for (const [action, args] of [[undefined, []], ["safari", ["-b","com.apple.Safari"]], ["chrome", ["-b","com.google.Chrome"]]]) {
    const calls = [];
    await launchBoard(fixture(), {
      action, open: async () => { calls.push("default"); throw Error("unavailable"); },
      run: async (file, argv, options) => {
        assert.equal(file, "/usr/bin/open");
        assert.deepEqual(argv, [...args, origin+invitation]);
        assert.equal(options.shell, false);
        assert.equal(options.timeout, 45000);
        calls.push("native");
      }
    });
    assert.deepEqual(calls, action ? ["native"] : ["default", "native"]);
  }
});

test("invalid, expired, stopped or changed classroom never reaches the browser", async () => {
  let count = 0;
  const options = {open:async()=>count++, run:async()=>count++, trust:async()=>true};
  for (const url of ["file:///tmp/example", origin + invitation + "&vault=save", origin + invitation + "\n",
    origin + invitation.slice(0,-1), origin + "/?view=home", "https://example.invalid:8943"+invitation]) {
    await assert.rejects(launchBoard(fixture(true,url), options));
  }
  for (const action of ["-a", "https://example.invalid", {url:home}, "other"]) {
    await assert.rejects(launchBoard(fixture(), {...options, action}));
  }
  const expired = fixture();
  expired.activeCertificate().expiry = Date.now()-1;
  await assert.rejects(launchBoard(expired, options));
  const host = fixture(false, home);
  Object.assign(host.activeCertificate(), {ip:"127.0.0.1",simulated:true});
  host.connectionURL = () => "https://127.0.0.1:8943/?view=home";
  await assert.rejects(launchBoard(host, {...options, trust:async()=>{
    host.connectionURL = () => home + "&changed";
    return true;
  }}), /變更/);
  const stale = fixture();
  await assert.rejects(launchBoard(stale, {...options, open:async()=>{
    stale.connectionURL = () => origin + "/class#" + "y".repeat(43);
    throw Error();
  }}), /變更/);
  assert.equal(count, 0);
});

test("browser failure is redacted, retryable and does not stop the classroom", async () => {
  const host = fixture();
  const fail = async () => { throw Error("/private/test " + host.connectionURL()); };
  for (const action of [undefined, "safari", "chrome"]) {
    await assert.rejects(launchBoard(host, {open:fail, run:fail, action}), e => {
      assert.match(e.message, /瀏覽器|Safari|Chrome/);
      if (action) assert.match(e.message, /首次設定/);
      assert.doesNotMatch(e.message, /private|class#|https:/);
      return true;
    });
  }
  assert.equal((await launchBoard(host, {open:async()=>{}})).opened, true);
});
