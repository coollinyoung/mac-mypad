import { readFileSync } from "node:fs";
import { join } from "node:path";

// The desktop app is a public OAuth client. Never accept a web client or teacher credentials.
const project = "magnetic-alloy-517217-k7";
const endpoints = {
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
};
const allowed = new Set(["project_id","client_id","client_secret","redirect_uris",...Object.keys(endpoints)]);
function invalid() {
  throw Error("MyPad 通用版 Drive 桌面授權設定缺少或不正確。");
}

export function validateDesktopClient(data) {
  const c=data?.installed;
  if (!c || Object.keys(data).length!==1 || Object.keys(c).some(k=>!allowed.has(k)) ||
      c.project_id!==project || typeof c.client_id!=="string" ||
      !/^[a-zA-Z0-9_-]{1,180}\.apps\.googleusercontent\.com$/.test(c.client_id) ||
      typeof c.client_secret!=="string" || !/^[a-zA-Z0-9_-]{10,128}$/.test(c.client_secret) ||
      Object.entries(endpoints).some(([k,v])=>Object.hasOwn(c,k) && c[k]!==v) ||
      (Object.hasOwn(c,"redirect_uris") && (!Array.isArray(c.redirect_uris) ||
        c.redirect_uris.some(v=>v!=="http://localhost" && v!=="http://127.0.0.1")))) invalid();
  return {installed:{project_id:project,client_id:c.client_id,client_secret:c.client_secret}};
}

export function readDesktopClient(file) {
  try {
    return validateDesktopClient(JSON.parse(readFileSync(file,"utf8")));
  } catch {
    invalid(); // JSON parse errors can include portions of the file.
  }
}

export function loadDriveClient(root) {
  try {
    const {installed}=readDesktopClient(join(root,"drive-desktop.json"));
    return {clientId:installed.client_id,clientSecret:installed.client_secret};
  } catch {
    // Fail closed for Drive only. Local teaching, export and recovery must still work.
    return {clientId:""};
  }
}
