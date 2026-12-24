import { execFile } from "node:child_process";
import { X509Certificate } from "node:crypto";
import { mkdtemp, writeFile, unlink, rmdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
const run = promisify(execFile);

// Public TLS is verified by the engine and never needs a local anchor.
// In IP mode check only the current host's self-signed certificate. Never alter system trust.
export async function macTrust(info, show = false) {
  const cert = new X509Certificate(Buffer.from(info.der,"base64"));
  if (!cert.ca || !/^MyPad (School|Pilot) CA [A-F0-9]{12}$/.test(info.name)
      || cert.subject !== "CN=" + info.name || cert.fingerprint256 !== info.fingerprint
      || !cert.verify(cert.publicKey) || Date.parse(cert.validFrom)>Date.now()
      || Date.parse(cert.validTo)<=Date.now()) throw Error("教師主機憑證核對失敗。");
  if (process.platform !== "darwin") return false;
  const dir = await mkdtemp(path.join(tmpdir(), "MyPad-verify-"));
  const file = path.join(dir, "host.cer");
  try {
    await writeFile(file, cert.raw, {flag:"wx",mode:0o600});
    try {
      await run("/usr/bin/security", ["verify-cert","-L","-p","basic","-c", file],{ timeout:8000 });
      return true;
    } catch {
      if (show) throw Error("原 IP 尚未受信任。請改用專屬網址，或依校方規定核對並在「鑰匙圈存取」管理公開憑證。");
      return false;
    }
  } finally {
    await unlink(file).catch(()=>{});
    await rmdir(dir).catch(()=>{});
  }
}
