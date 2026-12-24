// LaunchServices probe on a disposable Mac runner. No credentials, classroom or external URL.
import { execFile, spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import { once } from "node:events";
import { promisify } from "node:util";
import { setTimeout as wait } from "node:timers/promises";
import assert from "node:assert/strict";

assert.equal(process.platform, "darwin");
assert.equal(process.env.RUNNER_ENVIRONMENT, "github-hosted");
const run = promisify(execFile);
const visits = new Map();
const server = createServer((req, res) => {
  if (req.method === "GET") visits.set(req.url, req.headers["user-agent"] || "");
  res.writeHead(200, {"Content-Type":"text/plain", "Cache-Control":"no-store"});
  res.end("MyPad browser check");
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = "http://127.0.0.1:" + server.address().port;
async function received(path, label) {
  for (let i = 0; i < 180 && !visits.has(path); i++) await wait(250);
  const agent = visits.get(path) || "";
  if (label === "Chrome") return /Chrome\//.test(agent);
  if (label === "Safari") return /Version\/.* Safari\//.test(agent) && !/Chrome\//.test(agent);
  return !!agent;
}
let chrome;
try {
  // Complete first-run initialization in a disposable profile before testing
  // the same LaunchServices calls as the app. No browser flags in MyPad.
  const warm = "/" + randomUUID();
  chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
    "--no-first-run", "--no-default-browser-check",
    "--user-data-dir=" + mkdtempSync(join(tmpdir(),"myp-browser-")), origin + warm
  ], {stdio:"ignore"});
  chrome.unref();
  assert.ok(await received(warm, "Chrome"), "Chrome profile did not load the isolated test page");
  console.log("Isolated Chrome profile ready");
  for (const [label, bundle] of [["default", ""], ["Safari","com.apple.Safari"], ["Chrome","com.google.Chrome"]]) {
    const path = "/" + randomUUID();
    const target = origin + path;
    const args = bundle ? ["-b",bundle,target] : [target];
    try {
      await run("/usr/bin/open", args, {shell:false, timeout:45000});
      const ok = await received(path, label);
      console.log("LaunchServices", process.arch, label, "accepted", "loopback GET", ok);
      if (!ok) process.exitCode = 1;
    } catch (e) {
      console.log("LaunchServices", process.arch, label, "unavailable", e.code);
      process.exitCode = 1;
    }
  }
} finally {
  chrome?.kill();
  server.close();
  server.closeAllConnections();
}
