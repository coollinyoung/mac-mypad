// All URLs and disk paths are owned by the main process, never supplied by the renderer.
import { createHash, randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { createReadStream, createWriteStream } from "node:fs";
import { lstat, mkdir, rename, unlink } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const releases = "https://github.com/coollinyoung/mac-mypad/releases";
const assets = "https://release-assets.githubusercontent.com/github-production-release-asset/1509588338/";
const maxBytes = 1024 ** 3;
const fail = () => { throw Error("Invalid update"); };

function parts(s) {
  if (!/^(?:0|[1-9]\d{0,7})(?:\.(?:0|[1-9]\d{0,7})){2}$/.test(s)) fail();
  return s.split(".").map(Number);
}
export function newer(candidate, installed) {
  const local = parts(installed);
  for (const [i, v] of parts(candidate).entries()) if (v !== local[i]) return v > local[i];
  return false;
}
async function get(fetcher, url, signal) {
  const res = await fetcher(url, {redirect:"manual", signal, cache:"no-store", credentials:"omit",
    headers:{"Accept-Encoding":"identity"}});
  if (res.status === 200 && res.body) return res;
  await res.body?.cancel();
  if (res.status !== 302) fail();
  return res.headers.get("location") || fail();
}
async function asset(fetcher, url, signal) {
  const redirect = await get(fetcher, url, signal);
  if (typeof redirect !== "string" || !new URL(redirect).href.startsWith(assets)) fail();
  const response = await get(fetcher, redirect, signal);
  if (typeof response === "string") fail();
  return response;
}
async function manifest(fetcher, current, signal) {
  const prefix = releases + "/tag/v";
  const tag = await get(fetcher, releases + "/latest", signal);
  if (typeof tag !== "string" || !tag.startsWith(prefix)) fail();
  const version = tag.slice(prefix.length);
  if (!newer(version, current)) return {version};
  const name = "MyPad-macOS-" + version + "-universal.dmg";
  const url = releases + "/download/v" + version + "/" + name;
  const response = await asset(fetcher, url + ".sha256", signal);
  let text = "";
  for await (const b of response.body) {
    if (text.length + b.length > 256) fail();
    text += Buffer.from(b).toString("latin1");
  }
  const digest = text.slice(0,64);
  if (!/^[a-f0-9]{64}$/.test(digest) || text.trimEnd() !== digest + "  " + name) fail();
  return {version, name, url, digest};
}

async function matches(file, digest) {
  const stat = await lstat(file);
  if (!stat.isFile() || stat.nlink !== 1 || !stat.size || stat.size > maxBytes) return false;
  const hash = createHash("sha256");
  for await (const b of createReadStream(file)) hash.update(b);
  return hash.digest("hex") === digest;
}

// Only apply a download quarantine to a newly created private file. Never clear it.
async function markDownload(file) {
  const stamp = Math.floor(Date.now()/1000).toString(16);
  await run("/usr/bin/xattr", ["-w","com.apple.quarantine","0083;"+stamp+";MyPad;"+randomUUID(),file], {timeout:15000});
}
export async function verifyImage(file) {
  const {stdout} = await run("/usr/bin/xattr", ["-p","com.apple.quarantine",file], {timeout:15000});
  if (!stdout.trim()) fail();
  await run("/usr/bin/hdiutil", ["verify",file], {timeout:120000});
}
async function receive(fetcher, release, cache, signal, progress, mark) {
  const tmp = join(cache, randomUUID()+".part");
  const response = await asset(fetcher, release.url, signal);
  const total = Number(response.headers.get("content-length"));
  if (!Number.isSafeInteger(total) || total <= 0 || total > maxBytes) {
    await response.body.cancel();
    fail();
  }
  let bytes = 0, last = -1;
  const hash = createHash("sha256");
  try {
    await pipeline(response.body, async function* (source) {
      for await (const b of source) {
        bytes += b.length;
        if (bytes > total) fail();
        hash.update(b);
        const percent = Math.floor(bytes * 100 / total);
        if (percent > last) progress(last = percent);
        yield b;
      }
    }, createWriteStream(tmp,{flags:"wx",mode:0o600}), {signal});
    if (bytes !== total || hash.digest("hex") !== release.digest) fail();
    await mark(tmp);
    signal.throwIfAborted();
    await rename(tmp, join(cache, release.name));
  } finally {
    await unlink(tmp).catch(()=>{});
  }
}

export function macUpdates({current, cache, fetcher=fetch, mark=markDownload, verify=verifyImage,
  progress, confirm, stop, open, reveal, quit}) {
  let release, ready=false, pending, transfer;
  function status(extra={}) {
    return {current, latest:release?.version, available:!!release?.name, ready, ...extra};
  }
  async function directory() {
    await mkdir(cache,{recursive:true,mode:0o700});
    if (!(await lstat(cache)).isDirectory()) fail();
  }
  return async function handle(cmd) {
    if (cmd === "macVersion") return status();
    if (cmd === "macCancel") {
      transfer?.abort();
      return status();
    }
    if (pending) return status({error:"更新作業進行中，請稍候。"});
    pending = true;
    let stopped = false;
    try {
      if (cmd === "macCheck") {
        const next = await manifest(fetcher,current,AbortSignal.timeout(25000));
        release = next;
        ready = false;
        if (next.name) {
          await directory();
          ready = await matches(join(cache,next.name),next.digest).catch(()=>false);
        }
        return status();
      }
      const file = release?.name && join(cache,release.name);
      if (cmd === "macFolder") {
        await directory();
        await reveal(cache,ready ? file : undefined);
        return status();
      }
      if (!file) return status({error:"請先檢查更新。"});
      if (cmd === "macDownload" && !ready) {
        transfer = new AbortController();
        const signal = AbortSignal.any([transfer.signal, AbortSignal.timeout(15*60*1000)]);
        await directory();
        await receive(fetcher,release,cache,signal,progress,mark);
        ready = true;
        return status();
      }
      if (cmd !== "macInstall" || !ready) return status({error:"請先下載並核對更新檔。"});
      if (!await confirm(release.version)) return status({cancelled:true});
      ready = false;
      await directory();
      if (!await matches(file,release.digest)) fail();
      await verify(file);
      ready = true;
      await stop();
      stopped = true;
      await open(file);
      quit();
      return status({opened:true});
    } catch {
      if (transfer?.signal.aborted) return status({cancelled:true});
      if (cmd === "macCheck") {
        release = undefined;
        ready = false;
        return status({error:"無法確認最新正式版，請檢查網路後重試。"});
      }
      if (cmd === "macFolder") return status({error:"無法開啟下載資料夾，請檢查權限。"});
      if (stopped) return status({stopped:true,error:"看板已停止，無法開啟安裝檔。請檢查系統提示或重新啟動看板。"});
      if (cmd === "macInstall" && ready) return status({error:"無法安全停止看板。請確認備份、還原或教材處理已完成，再試一次。"});
      return status({error:"下載或校驗未完成。請確認網路與儲存空間，重新檢查並下載更新。"});
    } finally {
      pending = false;
      transfer = undefined;
    }
  };
}
