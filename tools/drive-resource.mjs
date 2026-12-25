import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { readDesktopClient } from "../src/drive-client.mjs";

// Only the already-distributed MyPad Desktop application's Google client is shared.
// Do not read a sibling project, a user's Downloads, a web client or a school config.
const installer = "MyPad-School-Login-Setup-1.0.55-x64.exe";
const source = "https://github.com/coollinyoung/cloudlogin-mypad/releases/download/v1.0.55/"+installer;
const installerHash = "ea3294ccee0a4dbfef8819ff35c98db546cfe5884e0ac9471cbd63df6ca5a2d7";
const resourceHash = "88f62e69f8c80c1cc580539eca9f05cba18b422922793bbfce9e6cc76700db00";
const filename = "drive-desktop.json";
const sha = data=>createHash("sha256").update(data).digest("hex");

export function checkDriveResource(root) {
  const file=join(root,filename);
  readDesktopClient(file);
  if(sha(readFileSync(file))!==resourceHash) throw Error("Mac Drive 安裝資源與核准版本不符。");
}

export function stageDriveResource(app) {
  const root=join(app,"resources"), file=join(root,filename);
  if(existsSync(file)) {
    checkDriveResource(root);
    return;
  }
  const temp=mkdtempSync(join(tmpdir(),"mypad-mac-drive-"));
  try {
    const local=process.env.MYPAD_DESKTOP_INSTALLER;
    const archive=local ? resolve(local) : join(temp,installer);
    if(!local) execFileSync("curl",["-fsSL","--proto","=https","--proto-redir","=https",
      "--retry","3","--max-time","150","-o",archive,source]);
    if(sha(readFileSync(archive))!==installerHash) throw Error("MyPad Desktop 發行檔校驗失敗。");
    // Read just the allow-listed resource, without running the installer.
    const seven=process.platform==="win32"
      ? resolve(".work/upstream/.local/board/node_modules/electron-winstaller/vendor/7z-x64.exe")
      : "7zz";
    const extract=(archive,entry)=>execFileSync(seven,["e","-y","-r",archive,entry],{cwd:temp,stdio:"ignore"});
    extract(archive,"app-64.7z");
    extract("app-64.7z","resources/"+filename);
    const normalized=JSON.stringify(readDesktopClient(join(temp,filename)));
    if(sha(normalized)!==resourceHash) throw Error("MyPad Desktop 授權資源不符。");
    mkdirSync(root,{recursive:true});
    writeFileSync(file,normalized,{flag:"wx",mode:0o600});
    checkDriveResource(root);
  } finally {
    rmSync(temp,{recursive:true,force:true,maxRetries:3});
  }
}
