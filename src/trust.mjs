import { execFile } from "node:child_process";
import { X509Certificate } from "node:crypto";
import { mkdtemp, writeFile, unlink, rmdir } from "node:fs/promises";
import { isIPv4 } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
const run = promisify(execFile);

// Public TLS is verified by the engine and never needs a local anchor.
// Verify the site's certificate under the SSL policy. Checking just the CA's
// basic policy cannot tell us whether macOS trusts HTTPS for this IP.
export async function macTrust(info, verify = process.platform === "darwin" ? run : null) {
  const cert = new X509Certificate(Buffer.from(info.der,"base64"));
  if (!cert.ca || !/^MyPad (School|Pilot) CA [A-F0-9]{12}$/.test(info.name)
      || cert.subject !== "CN=" + info.name || cert.fingerprint256 !== info.fingerprint
      || !cert.verify(cert.publicKey) || Date.parse(cert.validFrom)>Date.now()
      || Date.parse(cert.validTo)<=Date.now()) throw Error("教師主機憑證核對失敗。");
  let leaf;
  try {
    leaf = new X509Certificate(info.serverCert);
    if (!isIPv4(info.ip) || leaf.ca || !leaf.checkIP(info.ip) ||
        !leaf.checkIssued(cert) || !leaf.verify(cert.publicKey) ||
        Date.parse(leaf.validFrom)>Date.now() || Date.parse(leaf.validTo)<=Date.now())
      throw Error();
  } catch {
    throw Error("無法核對本次 HTTPS 網站憑證與教師主機 IP，請重新檢查網卡。");
  }
  if (!verify) return false;
  const dir = await mkdtemp(path.join(tmpdir(), "MyPad-verify-"));
  const file = path.join(dir, "host.cer");
  try {
    await writeFile(file, leaf.raw, {flag:"wx",mode:0o600});
    try {
      // No -r: only roots already trusted by this Mac may authorize the leaf.
      await verify("/usr/bin/security", ["verify-cert","-L","-p","ssl","-n",info.ip,"-c",file],{timeout:8000});
      return true;
    } catch {
      return false;
    }
  } finally {
    await unlink(file).catch(()=>{});
    await rmdir(dir).catch(()=>{});
  }
}
