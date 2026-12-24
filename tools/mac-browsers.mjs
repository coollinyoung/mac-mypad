// LaunchServices probe on a disposable Mac runner. No credentials, classroom or external URL.
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { once } from "node:events";
import { promisify } from "node:util";
import { setTimeout as wait } from "node:timers/promises";
import assert from "node:assert/strict";

assert.equal(process.platform, "darwin");
const run = promisify(execFile);
const visits = new Set();
const server = createServer((req, res) => {
  if (req.method === "GET") visits.add(req.url);
  res.writeHead(200, {"Content-Type":"text/plain", "Cache-Control":"no-store"});
  res.end("MyPad browser check");
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
try {
  for (const [label, bundle] of [["default", ""], ["Safari","com.apple.Safari"], ["Chrome","com.google.Chrome"]]) {
    const path = "/" + randomUUID();
    const target = "http://127.0.0.1:" + server.address().port + path;
    const args = bundle ? ["-b",bundle,target] : [target];
    try {
      await run("/usr/bin/open", args, {shell:false, timeout:8000});
      for (let i = 0; i < 80 && !visits.has(path); i++) await wait(250);
      console.log("LaunchServices", process.arch, label, "accepted", "loopback GET", visits.has(path));
    } catch (e) {
      console.log("LaunchServices", process.arch, label, "unavailable", e.code);
    }
  }
} finally {
  server.close();
  server.closeAllConnections();
}
