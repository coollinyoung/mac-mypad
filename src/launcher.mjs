import { execFile } from "node:child_process";
import { X509Certificate } from "node:crypto";
import { isIPv4 } from "node:net";
import { promisify } from "node:util";
import { boardURL, trialName, PORT } from "../pilot/address.mjs";
import { checkHealth } from "./service.mjs";
import { macTrust } from "./trust.mjs";

const runFile = promisify(execFile);
const browsers = new Map([["safari", "com.apple.Safari"], ["chrome", "com.google.Chrome"]]);

// The renderer can select a fixed action, never a URL, application path or command line.
export async function launchBoard(host, { action, open, run = runFile, trust = macTrust }, onlyTrust = false) {
  const browser = browsers.get(action);
  const vault = action === "save" || action === "load";
  if (action !== undefined && !browser && !vault) throw Error("無法辨識開啟方式。");

  const info = host.activeCertificate();
  const url = host.connectionURL();
  if (!isIPv4(info.ip)) throw Error("無法核對教師主機 IP。");
  if (!info.publicTLS && !(info.simulated === true && info.ip === "127.0.0.1"))
    throw Error("僅能使用本次驗證通過的專屬網址。");
  const home = boardURL(info.ip);
  const origin = info.publicTLS ? info.origin : new URL(home).origin;
  if (info.publicTLS && (!trialName(info.name) || origin !== "https://" + info.name + ":" + PORT))
    throw Error("無法核對專屬網址及憑證。");
  const prefix = origin + "/class#";
  if ((info.publicTLS || url !== home) &&
      !(url.startsWith(prefix) && /^[\w-]{43}$/.test(url.slice(prefix.length))))
    throw Error("看板網址和目前網卡不符。");

  const ensureCurrent = () => {
    if (host.activeCertificate() !== info || host.connectionURL() !== url ||
        !Number.isFinite(info.expiry) || info.expiry <= Date.now())
      throw Error("連線已變更或憑證已過期，請重新啟動看板。");
  };
  ensureCurrent();
  const trusted = info.publicTLS || await trust(info);
  ensureCurrent();
  if (onlyTrust) return { trusted, opened:false };

  // Keychain trust and the classroom's own TLS identity are separate checks.
  // Confirm the live IP against this host's CA. Safari/Chrome still enforce their own TLS policy.
  if (!trusted) {
    try {
      const ca = new X509Certificate(Buffer.from(info.der, "base64"));
      await checkHealth(origin, ca.toString());
    } catch {
      throw Error("無法核對目前教室的 HTTPS 連線，請檢查網卡及憑證後再試。");
    }
    ensureCurrent();
  }

  // The home route uses the query string. The invite route keeps vault inside its fragment.
  const target = vault ? url + "&vault=" + action : url;
  const cancelHint = info.publicTLS && host.beforeOpen ? await host.beforeOpen() : undefined;
  ensureCurrent();
  if (!browser) {
    try {
      await open(target);
      return { trusted, opened:true };
    } catch {
      ensureCurrent();
    }
  }
  try {
    const args = browser ? ["-b", browser, target] : [target];
    await run("/usr/bin/open", args, {shell:false, timeout:45000});
  } catch {
    cancelHint?.();
    // execFile errors include the arguments, which may contain a private invitation.
    if (browser) throw Error("無法開啟 " + (action === "safari" ? "Safari" : "Google Chrome") +
      "。請確認已安裝且允許使用，先開啟瀏覽器完成首次設定後再試，或改用其他瀏覽器。");
    throw Error("無法開啟預設瀏覽器。請回到「教學空間」，展開「選擇瀏覽器」改用 Safari 或 Google Chrome。");
  }
  return { trusted, opened:true };
}
