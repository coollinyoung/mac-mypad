// Assemble only the components the Windows reference packages, without its installer/updater.
import path from "node:path";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const source = path.resolve(".work/upstream"), app = path.resolve(".work/mac");
const read = name => readFileSync(name,"utf8").replaceAll("\r\n","\n");
const json = (name, value) => writeFileSync(path.join(app,name),JSON.stringify(value,null,2)+"\n");
const copy = (name, target=name) => cpSync(path.join(source,name),path.join(app,target),{recursive:true});
const {version} = JSON.parse(read("package.json"));
const upstreamVersion = "1.0.49";
if (JSON.parse(read(source+"/package.json")).version !== upstreamVersion) throw Error("Wrong engine");
mkdirSync(app,{recursive:true});
for (const name of ["src/server","src/web","src/desktop/backup-worker.mjs","src/hosted-entry","dist/index.html","licenses"])
  copy(".local/board/"+name,"base/board/"+name);
json("base/board/package.json",{name:"cloudlogin-mypad",productName:"MyPad",version,type:"module",releaseLabel:"MyPad v"+version});
for (const name of ["local-backup","broker","integration","roles","address","classroom"])
  copy("pilot/"+name+".mjs");
const product = read(source+"/pilot/product.mjs");
const previous = 'export const version = "' + upstreamVersion + '";';
if (!product.includes(previous)) throw Error("Unexpected product version");
writeFileSync(app+"/pilot/product.mjs", product.replace(previous,'export const version = "' + version + '";'));
for (const name of ["preload.cjs","host.png","roles.js","tls.mjs","lan-https.mjs","local-certificate.mjs"])
  copy("desktop/"+name);
for (const name of ["network.mjs","trust.mjs","launcher.mjs","portable-check.mjs","mac-updates.mjs","update-host.mjs"]) cpSync("src/"+name,app+"/desktop/"+name);

function adapt(name, changes) {
  let data = read(source+"/desktop/"+name);
  for (const [key, replacement] of changes) {
    const changed = data.replace(key,replacement);
    if (data===changed) throw Error("Review upstream "+name+" for "+String(key));
    data=changed;
  }
  writeFileSync(app+"/desktop/"+name,data.replaceAll("Windows","macOS"));
}
const boardPaths = [/\.local\/board/g,"base/board"];
adapt("interfaces.mjs", [
  [/import \{ execFile \}.*\nimport \{ promisify \}.*\n/,'import { interfacesOnMac } from "./network.mjs";\n'],
  [/import path .+\nconst run = .+\n/,""],
  [/export async function discover\(broker\) \{[\s\S]*?\n\}/,
  'export async function discover(broker) {\n  const {rows, active} = await interfacesOnMac();\n  return authorizedInterfaces(rows, active, broker);\n}']
]);
adapt("service.mjs", [
  boardPaths,
  ['accessMode: settings?.accessMode || "original"', 'accessMode: settings?.accessMode || (!h || isLocalHost(h.id) ? "dynv6" : "original")'],
  // Keep the IP server certificate in the main process, separate from the renderer result.
  ["      info.ip = ip;", "      info.ip = ip;\n      if (!lan) info.serverCert = material.cert;"]
]);
adapt("registration.mjs", [["原 Windows 帳戶","原 Mac 帳戶"]]);
adapt("profile.mjs", [["停止 Windows 程式","停止 Mac 程式"]]);
adapt("drive.mjs", [boardPaths,["換機時請先用同一擁有者登入，再匯入整機 ZIP。","換機時須核對相同擁有者識別碼。Google 登入會依主機區分，請從原機匯出單一看板再匯入副本。"]]);
adapt("main.mjs", [
  ['import { launchBoard, windowsTrust } from "./launcher.mjs";','import { launchBoard } from "./launcher.mjs";\nimport { macTrust } from "./trust.mjs";'],
  ['let win,','let smokeURL;\nlet win,'],
  [/  const checked = await windowsTrust[\s\S]*?(?=  if \(\n    !checked &&)/,
   '  const checked = await macTrust(host.activeCertificate());\n' +
   '  const result = await win.webContents.executeJavaScript(\'window.pilot.call("openBoard")\');\n' +
   '  if (!result.opened || result.trusted !== checked) throw Error("開啟看板自測失敗。");\n' +
   '  const opened = smokeURL;\n'],
  ['import { desktopUpdates } from "./updates.mjs";','import { launcherUpdates } from "./update-host.mjs";\nprocess.umask(0o077);'],
  ['path.join(process.env.LOCALAPPDATA, "MyPadLoginPilot")','path.join(app.getPath("appData"), "tw.mypad.mac.pilot")'],
  [/app\.setAppUserModelId[\s\S]*?(?=const report =)/,
    'const selfTestFile = path.join(smoke ? os.tmpdir() : directory, networkCheck ? "network-test.json" : "mac-pilot-check-"+process.pid+".json");\n'],
  ['win.removeMenu();','// macOS uses the native application and Edit menus.'],
  ['    await host.stop();\n    const list =', '    await host.stopForUpdate();\n    const list ='],
  ['writeFileSync(selfTestFile, JSON.stringify(result));','writeFileSync(selfTestFile, JSON.stringify(result), smoke ? {flag:"wx"} : {});'],
  ['    report({\n      ok: true,',`
    const {portableCheck}=await import("./portable-check.mjs");
    await portableCheck();
    const reopened = controller({directory,crypto:safeStorage,base:path.dirname(here),simulate:"fresh",notify:()=>{}});
    const saved = await reopened.scan();
    if (!saved.registered || reopened.dataDirectory() !== host.dataDirectory() || saved.boardCount !== 1)
      throw Error("主機識別或教室重讀失敗。");
    const again = await reopened.start(saved.rows[0], "");
    if (again.url !== tested.url || again.version !== tested.version || !again.firstTeacher)
      throw Error("重啟後網址、版本或權限不一致。");
    await reopened.stop();
    report({
      restart:true,zipRoundTrip:true,macUpdatePanel:true,safariRecovery:true,
      ok: true,`],
  [/  const updatesDirectory = .+\n/,""], ["    updatesDirectory,\n",""],
  [/  const updates = desktopUpdates[\s\S]*?(?=  win.on\("close")/,
    '  const macCommand = launcherUpdates({app,win,host,dialog,shell,directory,smoke});\n'],
  ['  const opened = smokeURL;', `  const opened = smokeURL;
  const recovery = await win.webContents.executeJavaScript(
    'document.getElementById("safariHelp").hidden && document.getElementById("prepareDedicated").textContent.includes("改用專屬網址") && typeof document.getElementById("prepareDedicated").onclick === "function"'
  );
  if (!recovery) throw Error("Safari 專屬網址切換入口核對失敗。");
  const panel = await win.webContents.executeJavaScript(
    '(async () => {document.getElementById("navUpdates").click();return !document.getElementById("Updates").hidden && !document.getElementById("macCheck").hidden && (await window.pilot.call("macVersion")).current;})()'
  );
  if (panel !== app.getVersion()) throw Error("軟體更新入口核對失敗。");`],
  [/    \/\/ Checking and downloading[\s\S]*?(?=    if \(typeof cmd === "string" && cmd.startsWith\("drive"\))/,
    `    if (["macVersion","macCheck","macDownload","macCancel","macFolder","macInstall"].includes(cmd)) {
      if (quitting || (busy && cmd === "macInstall")) return {error:"正在處理其他操作，請稍候。"};
      if (cmd === "macInstall") busy = true;
      try { return await macCommand(cmd); }
      finally { if (cmd === "macInstall") busy = false; }
    }
`],
  [/    \/\/ 檢查和下載更新[\s\S]*?(?=    busy = true;)/,""],
  [/      if \(cmd === "updateInstall".*\n.*updateFolder.*\n/,""],
  [/      if \(cmd === "openBoard" \|\| cmd === "trust"\) \{[\s\S]*?(?=      if \(cmd === "inventory"\))/,
   '      if (["openBoard", "trust", "checkTrust"].includes(cmd)) {\n' +
   '        return await launchBoard(host, {\n' +
   '          action: ip,\n' +
   '          open: smoke ? url => { smokeURL = url; } : url => shell.openExternal(url, {activate:true}),\n' +
   '          run: smoke ? async () => { throw Error("自測不開啟外部程式。"); } : undefined,\n' +
   '        }, cmd !== "openBoard");\n' +
   '      }\n'],
  ['(input.control &&','((input.control || input.meta) &&'],
  ['"MyPad-Workshop.html"','"MyPad-Mac.html"'],
  ['"../tools/workshop/lesson.html"','"../MyPad-Mac.html"'],
  ['無法開啟研習簡報。請用瀏覽器開啟部署包內的 MyPad-Workshop.html。','無法開啟 Mac 操作說明。']
]);
adapt("index.html",[
  ["教師主機 · 安裝即用","教師主機 · macOS"],
  [/Windows x64/g,"macOS 通用版"],
  [/若校方允許，也可使用 Windows\s+行動熱點，讓 iPad 加入該熱點。/,"請確認 Mac 的區域網路和防火牆權限。"],
  ["設定 Windows 信任","核對 Mac 信任"],
  [/<\/div>(?=\s*<\/div>\s*<div id="firstTeacher")/,
   '</div>\n              <details id="browserOptions"><summary>選擇瀏覽器</summary>\n' +
   '                <div class="actions"><button id="openSafari" class="secondary small">用 Safari 開啟</button>\n' +
   '                <button id="openChrome" class="secondary small">用 Google Chrome 開啟</button></div>\n' +
   '              </details>\n' +
   '              <div id="safariHelp" class="note" hidden>\n' +
   '                <strong>Safari 無法開啟看板？</strong>\n' +
   '                <p>Mac 尚未確認信任這個 IP 的網站憑證。若出現私人連線警告，請停止登入。</p>\n' +
   '                <p id="safariAdvice"></p>\n' +
   '                <button id="prepareDedicated" class="secondary small" hidden>改用專屬網址…</button>\n' +
   '              </div>'],
  ["Google Drive 備份 →","資料與備份 →"],
  ["整機備份包含全部看板與教材，可用於異機還原。同步存入本機及 Google Drive 的 MyPad/Server，依臺灣日期從 MyPad-YYYYMMDD-1.zip 逐次編號。","此 Mac 安裝檔不含 Drive 桌面授權設定。請用下方本機整機 ZIP，檔案存於 MyPad/Server，依臺灣日期從 MyPad-YYYYMMDD-1.zip 逐次編號。"],
  ["下方的本機 ZIP 與 Google Drive 整機備份共用這項設定。","本機整機 ZIP 可加上班級名稱或代號。"],
  ["本機保存，已連接 Google Drive 時同步備份。","Mac 請用本機 ZIP。"],
  ["同一教室擁有者可選擇本機 ZIP，核對後再確認還原。若換機後帳號識別碼不同，請在「我的看板」匯入教師課程 ZIP。","整機還原必須符合原擁有者識別碼。若原擁有者是新北市教育帳號，請用同一帳號建立目的教室。Google 帳號會依主機區分，換新機請改用「匯入看板」建立副本。"],
  [/需要雙份備份時，由教室擁有者.*?(?=<\/p>)/,"整機還原保留目的主機自己的網址。跨主機移轉 Google 教師的課程時，請用「備份看板」及「匯入看板」。"],
  [/請先核對名稱與指紋。只有您確認後才會加入目前的 Windows\s+使用者憑證存放區。/,"原 IP 模式請依校方政策管理信任。建議選用專屬網址，無須安裝根憑證。"],
  [/<button id="dataCheck"[\s\S]*?(?=      <div id="Help")/,
   '<button id="dataCheck">檢查更新</button> <button id="openUpdateBackup" class="secondary">在 Finder 開啟整機備份</button>\n        </section>\n      </div>\n'+read("src/update-panel.html")],
  ["第一次帶領教師研習","第一次使用 Mac 教師主機"],["開啟教師研習簡報","開啟 Mac 操作說明"],
  ["用瀏覽器離線閱讀。可按方向鍵翻頁，也可以從目錄直接查看各項功能的操作示範。","未經 Apple 公證。請先備份，再到「軟體更新」下載並核對更新檔，最後在 Finder 完成安裝。"]
]);
adapt("style.css", [["#notice {", "#notice:not(.warning) {"]]);
adapt("ui.js",[
  ['    $("trustState").textContent = "";', '    $("trustState").textContent = "";\n    $("safariHelp").hidden = true;'],
  ['        if (action === "checkTrust") return;', '        showSafariHelp(result.trusted);\n        if (action === "checkTrust") return;'],
  ['    if (cmd === "stop" && value === "switch") {', '    if (cmd === "stop" && value === "dedicated") prepareDedicatedMode();\n    if (cmd === "stop" && value === "switch") {'],
  [/button:not\(#drivePanel button, \.backupGrid button\)/g,"button:not(#drivePanel button, .backupGrid button, #Updates button)"],
  ['$("padSave").onclick', '$("openSafari").onclick = () => execute("openBoard", "safari");\n' +
   '$("openChrome").onclick = () => execute("openBoard", "chrome");\n$("padSave").onclick'],
  ['function notice(message = "") {','function notice(message = "", warning = false) {\n  $("notice").classList.toggle("warning", warning);'],
  ['notice("已取消信任。看板仍在運作，稍後可到「HTTPS 連線」設定。");',
   'notice("未能確認 Mac 已信任原 IP 憑證。若瀏覽器顯示憑證警告，請停止登入，改用專屬網址或依校方規定核對憑證。", true);'],
  ['目前的 Windows 使用者已信任本次憑證。','macOS 已核對這個 IP 的網站憑證，瀏覽器會另行驗證。'],
  ['目前的 Windows 使用者尚未信任本次憑證。','未能確認 Mac 已信任原 IP 憑證。主機已完成自我檢查，瀏覽器會另行驗證。'],
  [/HTTPS 已驗證/g,'主機 HTTPS 自我檢查通過'],
  ['請按 Ctrl+C 複製', '請按 ⌘C 複製'],
  [/^ *Updates: .*\n|^ *if \(data\.updatesDirectory\).*\n|^ *updateButtons\(\);\n|^ *const fromUpdates = .*\n|^ *if \(fromUpdates\).*\n|^ *"updateFolder",\n/gm,""],
  ["const pages = {",'const pages = {\n  Updates: ["MYPAD · MACOS", "軟體更新", "檢查與下載期間可繼續授課。"],'],
  [/let updating = ""[\s\S]*?(?=window.pilot.change\()/,""],
  [/  if \(typeof m.updateProgress[\s\S]*?(?=  if \(m.offline\))/,
    '  if (Number.isInteger(m.macPercent)) showMacProgress(m.macPercent);\n']
]);
writeFileSync(app+"/desktop/ui.js",read(app+"/desktop/ui.js")+"\n"+read("src/update-ui.mjs")+"\n"+read("src/safari-help.mjs"));
adapt("drive-ui.js",[
  ["缺少設定","本機模式"],
  ["缺少 Drive 授權設定，請使用完整的 MyPad 安裝程式。","Mac 版未載入 Drive 桌面授權設定。請使用下方本機 ZIP 備份與還原。"]
]);
cpSync("src/help.html", app+"/MyPad-Mac.html");
copy("desktop/runtime-lock.json","package-lock.json");
const lock = JSON.parse(read(app+"/package-lock.json"));
lock.version = lock.packages[""].version = version;
json("package-lock.json", lock);
json("package.json",{
  name:lock.name,productName:"MyPad",version,main:"desktop/main.mjs",type:"module",private:true,
  author:"MyPad",description:"MyPad 免啟用碼版 macOS 教師主機",dependencies:lock.packages[""].dependencies,
  build:{
    appId:"tw.mypad.mac.pilot",electronVersion:"45.6.1",asar:true,npmRebuild:false,publish:null,
    directories:{output:"../../out"},
    files:["desktop/**/*","pilot/**/*","base/**/*","!base/board/src/server/software-updates.mjs","package.json"],
    extraResources:[{from:"MyPad-Mac.html",to:"MyPad-Mac.html"}],
    mac:{target:"dir",identity:null,minimumSystemVersion:"13.0",category:"public.app-category.education",
      extendInfo:{NSLocalNetworkUsageDescription:"讓同一校園內的師生透過安全連線開啟這台 Mac 上的 MyPad 教室。"}}
  }
});
if(!process.argv.includes("--reuse") || !existsSync(app+"/node_modules/express"))
  execFileSync(process.execPath,[process.env.npm_execpath,"ci","--ignore-scripts","--omit=optional","--no-audit","--no-fund"],{cwd:app,stdio:"inherit"});
for(const file of ["main.mjs","ui.js","drive-ui.js"]) execFileSync(process.execPath,["--check",app+"/desktop/"+file]);
await import("../.work/mac/desktop/service.mjs");
