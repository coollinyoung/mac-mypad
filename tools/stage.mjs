// Assemble only the components the Windows reference packages, without its installer/updater.
import path from "node:path";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { stageDriveResource } from "./drive-resource.mjs";
import { stageBoardClient } from "./board-client.mjs";
import { readDesktopClient } from "../src/drive-client.mjs";
import { driveScheme } from "../src/drive-return.mjs";
const source = path.resolve(".work/upstream"), app = path.resolve(".work/mac");
const read = name => readFileSync(name,"utf8").replaceAll("\r\n","\n");
const json = (name, value) => writeFileSync(path.join(app,name),JSON.stringify(value,null,2)+"\n");
const copy = (name, target=name) => cpSync(path.join(source,name),path.join(app,target),{recursive:true});
const {version} = JSON.parse(read("package.json"));
const upstreamVersion = "1.0.49";
if (JSON.parse(read(source+"/package.json")).version !== upstreamVersion) throw Error("Wrong engine");
mkdirSync(app,{recursive:true});
stageDriveResource(app);
const driveProtocol = driveScheme(readDesktopClient(path.join(app,"resources/drive-desktop.json")).installed.client_id);
for (const name of ["src/server","src/web","src/desktop/backup-worker.mjs","src/hosted-entry","dist/index.html","licenses"])
  copy(".local/board/"+name,"base/board/"+name);
json("base/board/package.json",{name:"cloudlogin-mypad",productName:"MyPad",version,type:"module",releaseLabel:"MyPad v"+version});
const boardRoot=path.join(app,"base/board");
cpSync("src/drive-client.mjs",path.join(boardRoot,"src/server/drive-client.mjs"));
cpSync("src/drive-return.mjs",path.join(boardRoot,"src/server/drive-return.mjs"));
const teacherDrive=path.join(boardRoot,"src/server/teacher-drive.mjs");
writeFileSync(teacherDrive,read(teacherDrive).replaceAll("Windows","Mac"));
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/drive-return.patch"],{stdio:"inherit"});
const dist=path.join(boardRoot,"dist/index.html");
for(const f of [path.join(boardRoot,"src/web/Index.html"),dist])
  writeFileSync(f,read(f).replaceAll("Windows 電腦","Mac"));
{
  const f=path.join(boardRoot,"src/web/teacher-drive-client.js");
  let script=read(f);
  for(const msg of ["缺少 Drive 授權設定，請使用完整的 MyPad 安裝程式。","此安裝包尚未內建 Drive 設定，請聯絡維護者更新。老師不需要填寫 JSON。"]){
    if(!script.includes(msg)) throw Error("Review upstream Drive status message");
    script=script.replace(msg,"這台 Mac 缺少有效的 Drive 設定。請換裝含 Drive 的完整 Mac 版，仍可使用本機 ZIP。");
  }
  const returnText="，再回到這個面板。";
  if(!script.includes(returnText)) throw Error("Review Google Drive consent instructions");
  script=script.replace(returnText,"。若瀏覽器詢問，請選擇打開「MyPad」，再回到此面板核對帳號。若顯示連線不安全，請按「返回」。");
  writeFileSync(f,script);
}
execFileSync("git", ["apply", "--no-index", "--directory=.work/mac/base/board", "--ignore-space-change", "tools/board-unsaved.patch"], {stdio:"inherit"});
execFileSync("git", ["apply", "--no-index", "--directory=.work/mac/base/board", "--ignore-space-change", "tools/board-participation.patch"], {stdio:"inherit"});
execFileSync("git", ["apply", "--no-index", "--directory=.work/mac/base/board", "--ignore-space-change", "tools/board-learning.patch"], {stdio:"inherit"});
execFileSync("git", ["apply", "--no-index", "--directory=.work/mac/base/board", "--ignore-space-change", "tools/board-model-key.patch"], {stdio:"inherit"});
for (const file of ["participation.js", "participation-client.js", "participation-data.js", "participation-style.js", "learning-rules.js", "learning.js", "learning-client.js", "learning-style.js", "model-key.js", "ai-provider.js", "ai-schema.js"])
  cpSync(path.join("src", file), path.join(boardRoot, "src/web", file));
execFileSync("git", ["apply", "--no-index", "--ignore-space-change", "--directory=.work/mac/base/board", "tools/classroom.patch"], {stdio:"inherit"});
await stageBoardClient(path.join(source, ".local/board"), boardRoot);
for (const name of ["local-backup","broker","integration","roles","address","classroom"])
  copy("pilot/"+name+".mjs");
const product = read(source+"/pilot/product.mjs");
const previous = 'export const version = "' + upstreamVersion + '";';
if (!product.includes(previous)) throw Error("Unexpected product version");
writeFileSync(app+"/pilot/product.mjs", product.replace(previous,'export const version = "' + version + '";'));
for (const name of ["preload.cjs","host.png","roles.js","tls.mjs","lan-https.mjs","local-certificate.mjs"])
  copy("desktop/"+name);
for (const name of ["network.mjs","public-https.mjs","trust.mjs","launcher.mjs","portable-check.mjs","mac-updates.mjs","update-host.mjs"]) cpSync("src/"+name,app+"/desktop/"+name);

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
  ["此主機尚未核准使用這個公網 IP", "專屬網址需要內網 IPv4 位址"],
  [/import \{ execFile \}.*\nimport \{ promisify \}.*\n/,'import { interfacesOnMac } from "./network.mjs";\n'],
  [/import path .+\nconst run = .+\n/,""],
  [/export async function discover\(broker\) \{[\s\S]*?\n\}/,
  'export async function discover(broker) {\n  const {rows, active} = await interfacesOnMac();\n  return authorizedInterfaces(rows, active);\n}']
]);
adapt("lan-https.mjs", [
  ['import acme from', 'import { publicRoots } from "./public-https.mjs";\nimport acme from'],
  ['connect, createServer, createSecureContext','connect, createServer'],
  ['可先關閉專屬網址，沿用原 IP 模式。','請確認網路後再試，教室資料仍保留。'],
  ['const server = createServer(material,','const roots = ca ?? publicRoots(leaf);\n  const server = createServer({cert:material.cert,key:material.key},'],
  ['      ca,\n      rejectUnauthorized:', '      ca: roots,\n      rejectUnauthorized:'],
  [/\/\/ 舊 IP 用原有憑證[\s\S]*$/, 'export { publicTLS } from "./public-https.mjs";\n']
]);
adapt("service.mjs", [
  boardPaths,
  ['      Object.assign(result, inventory(h));','      if (simulate) result.driveAvailable = app.drive.enabled();\n      Object.assign(result, inventory(h));'],
  ['import { prepareLan, dualTLS }', 'import { requireDedicated, publicTLS, publicClassroom } from "./public-https.mjs";\nimport { prepareLan }'],
  ['import { randomBytes, X509Certificate }','import { randomBytes }'],
  ['managed: settings?.managed === true,','managed: false,'],
  ['accessMode: settings?.accessMode || "original"', 'accessMode: "dynv6"'],
  ['accessMode = "original"', 'accessMode = simulate ? "original" : undefined'],
  ['    const h = host(true);', `    // The only non-public listener is the isolated, fixed loopback self-test.
    if (simulate) {
      if (ip !== "127.0.0.1" || accessMode !== "original" || managed)
        throw Error("自測限本機回送位址。");
    } else {
      const current = host();
      requireDedicated(accessMode, managed, row, !current || isLocalHost(current.id));
      if (!current && consent !== true) throw Error("請先閱讀並同意訂戶協議。");
    }
    const h = host(true);`],
  [/    \/\/ 公網以班級邀請[\s\S]*?(?=    const legacy =)/,""],
  ['    if (accessMode === "dynv6") {\n      if (row.hotspot) throw Error("專屬網址請選擇校內實體網卡。");','    if (!simulate) {'],
  [/    const lan = accessMode[\s\S]*?(?=    if \(!simulate && !connected\(row\)\))/,`    const lan = simulate ? null : await prepareLan({broker:ipBroker, ip, secret});
    const transport = simulate ? null : publicTLS(lan);
    const origin = simulate ? ipOrigin : lan.info.origin;
    const broker = simulate ? ipBroker : new Broker({...h, origin});
    const classroom = simulate
      ? (row.restricted ? createClassroom(origin) : null)
      : publicClassroom(createClassroom(origin, {localIP:ip, legacy, single:!!ipad}),lan.info);
    const url = classroom?.url ?? boardURL(ip);
    const access = classroom ? {classroom, dedicated:!simulate} : {allow:legacy};
    let info = lan?.info, fixture;
    if (simulate) {
      fixture = secret.read("loopback-test.bin");
      if (!fixture) {
        fixture = await issue(ip);
        secret.write("loopback-test.bin", fixture);
      }
      info = {...inspect(fixture, ip), serverCert:fixture.cert, simulated:true};
    }
`],
  ['tls: dual?.options ?? { cert: material.cert, key: material.key, minVersion: "TLSv1.2" }',
   'tls: simulate ? {cert:fixture.cert, key:fixture.key, minVersion:"TLSv1.2"} : transport.options'],
  [/      \/\/ 監聽成功[\s\S]*?(?=      const result = \{)/,`      let version;
      if (simulate) version = await checkHealth(ipOrigin, fixture.ca);
      else {
        try { version = await checkHealth(origin, undefined, {ip,fingerprint:info.fingerprint}); }
        catch { throw Error("專屬網址無法驗證，請確認網卡、DNS 及系統時間。請勿忽略憑證警告。"); }
        if (!connected(row) || Date.now() >= info.expiry) throw Error("網卡或公開憑證已變動，請重新偵測。");
      }
`],
  ['      let recheckAt = Date.now() + 120000;','      // The public listener has no raw-IP endpoint.'],
  ['      const legacyExpiry=inspect(material,ip).expiry;\n',''],
  [' || (!lan && Date.now() >= legacyExpiry)',''],
  ['dual.replace(next);','transport.replace(next);'],
  [/        if \(\n          !simulate &&\n          !offline &&[\s\S]*?(?=        if \(offline &&)/,'        if (Date.now() >= info.expiry) offline = true;\n'],
  ['certFile: lan ? null : certFile,','certFile: null,'],
  ['      if (isLocalHost(h.id)) return { ...result, local: true };','      if (!simulate || isLocalHost(h.id)) return { ...result, local: true };']
]);
// The validated public classroom is the only additional HTTPS origin.
// Do not register the legacy raw-IP broker.
const serverFile = app + "/base/board/src/server/server.mjs";
const server = read(serverFile);
const guard = 'if (authOptions.legacyBroker && tls && "https://" + req.headers.host === pilot.broker.origin)';
if (!server.includes(guard)) throw Error("Review classroom origin check");
writeFileSync(serverFile,server.replace(guard,
  'if ((authOptions.dedicated || authOptions.legacyBroker) && tls && "https://" + req.headers.host === pilot.broker.origin)'));
adapt("registration.mjs", [["原 Windows 帳戶","原 Mac 帳戶"]]);
adapt("profile.mjs", [["停止 Windows 程式","停止 Mac 程式"]]);
adapt("drive.mjs", [boardPaths,["換機時請先用同一擁有者登入，再匯入整機 ZIP。","換機時須核對相同擁有者識別碼。Google 登入會依主機區分，請從原機匯出單一看板再匯入副本。"]]);
adapt("main.mjs", [
  ['import { launchBoard, windowsTrust } from "./launcher.mjs";','import { launchBoard } from "./launcher.mjs";\nimport { macTrust } from "./trust.mjs";'],
  ['let win,','import { installDriveReturns } from "../base/board/src/server/drive-return.mjs";\ninstallDriveReturns(app);\nlet smokeURL;\nlet win,'],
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
    const {portableCheck,driveReturnCheck}=await import("./portable-check.mjs");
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
      restart:true,zipRoundTrip:true,macUpdatePanel:true,publicOnly:true,driveAvailable:tested.driveAvailable,
      driveReturn:driveReturnCheck(app,process.resourcesPath),
      ok: true,`],
  [/  const updatesDirectory = .+\n/,""], ["    updatesDirectory,\n",""],
  [/  const updates = desktopUpdates[\s\S]*?(?=  win.on\("close")/,
    '  const macCommand = launcherUpdates({app,win,host,dialog,shell,directory,smoke});\n'],
  ['  const opened = smokeURL;', `  const opened = smokeURL;
  const publicOnly = await win.webContents.executeJavaScript(
    'document.getElementById("publicMode").textContent.includes("Encrypt") && !document.querySelector("#accessMode,#managed,#profile,#file,#trust")'
  );
  if (!publicOnly) throw Error("專屬網址入口核對失敗。");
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
   '      if (cmd === "openBoard") {\n' +
   '        return await launchBoard(host, {\n' +
   '          action: ip,\n' +
   '          open: smoke ? url => { smokeURL = url; } : url => shell.openExternal(url, {activate:true}),\n' +
   '          run: smoke ? async () => { throw Error("自測不開啟外部程式。"); } : undefined,\n' +
   '        });\n' +
   '      }\n'],
  [/      if \(cmd === "profile"\) \{[\s\S]*?(?=      if \(cmd === "stop"\))/,""],
  [/      if \(cmd === "refresh"\)[\s\S]*?(?=      return \{ error: "無法使用這個功能。")/,""],
  ['(input.control &&','((input.control || input.meta) &&'],
  ['"MyPad-Workshop.html"','"MyPad-Mac.html"'],
  ['"../tools/workshop/lesson.html"','"../MyPad-Mac.html"'],
  ['無法開啟研習簡報。請用瀏覽器開啟部署包內的 MyPad-Workshop.html。','無法開啟 Mac 操作說明。']
]);
adapt("index.html",[
  ["教師主機 · 安裝即用","教師主機 · macOS"],
  [/Windows x64/g,"macOS 通用版"],
  [/若校方允許，也可使用 Windows\s+行動熱點，讓 iPad 加入該熱點。/,"請確認 Mac 的區域網路和防火牆權限。"],
  [/<div id="classMode"[\s\S]*?(?=<p id="scope")/,
   '<div id="publicMode"><strong>專屬網址 · Let’s Encrypt 公開憑證</strong><p>Mac 與 iPad 無須安裝憑證。啟動需要網路，隨機名稱與所選內網 IP 會寫入公開 DNS，教材保存在這台 Mac。</p></div>\n            '],
  ['進階設定　·　iPad 與憑證效期','進階設定　·　限制連線裝置'],
  [/<label class="choice"\s*><input id="managed"[\s\S]*?(?=<\/details>)/,''],
  ['原 IP 模式須先設定 iPad 憑證。','每次重啟請掃新碼。'],
  ['未核准的公網位址','公網位址'],
  ['設定 HTTPS 與 iPad →','查看 HTTPS 憑證 →'],
  [/<h2>教師電腦<\/h2>[\s\S]*?(?=<strong id="name")/,
    '<h2>Let’s Encrypt 公開憑證</h2>\n            </div>\n            <p id="trustState" role="status"></p>\n            '],
  [/<section class="certificate" id="manualCert"[\s\S]*?(?=<button class="link" data-go="Home">回到教學空間查看看板碼)/,''],
  [/<h3>2　準備平板[\s\S]*?(?=<h3>3)/,
   '<h3>2　準備平板</h3>\n          <p>教師登入後，請學生掃本次專屬網址的 QR Code。遇到憑證警告請停止登入，並確認網路與系統時間。</p>\n          '],
  [/<\/div>(?=\s*<\/div>\s*<div id="firstTeacher")/,
   '</div>\n              <details id="browserOptions"><summary>選擇瀏覽器</summary>\n' +
   '                <div class="actions"><button id="openSafari" class="secondary small">用 Safari 開啟</button>\n' +
   '                <button id="openChrome" class="secondary small">用 Google Chrome 開啟</button></div>\n' +
   '              </details>'],
  [/停用主機時請依學校規範移除\s+MyPad 描述檔和根憑證。/,""],
  ["Google Drive 備份 →","資料與備份 →"],
  ["整機備份包含全部看板與教材，可用於異機還原。同步存入本機及 Google Drive 的 MyPad/Server，依臺灣日期從 MyPad-YYYYMMDD-1.zip 逐次編號。","請在這台 Mac 的瀏覽器完成 Google 授權，回來核對帳號。按「整機備份到本機與 Google Drive」才會將完整教材存到兩處的 MyPad/Server。只要本機備份可使用下方 ZIP。"],
  ["同一教室擁有者可選擇本機 ZIP，核對後再確認還原。若換機後帳號識別碼不同，請在「我的看板」匯入教師課程 ZIP。","整機還原必須符合原擁有者識別碼。若原擁有者是新北市教育帳號，請用同一帳號建立目的教室。Google 帳號會依主機區分，換新機請改用「匯入看板」建立副本。"],
  [/需要雙份備份時，由教室擁有者.*?(?=<\/p>)/,"整機還原保留目的主機自己的網址。跨主機移轉 Google 教師的課程時，請用「備份看板」及「匯入看板」。"],
  [/<button id="dataCheck"[\s\S]*?(?=      <div id="Help")/,
   '<button id="dataCheck">檢查更新</button> <button id="openUpdateBackup" class="secondary">在 Finder 開啟整機備份</button>\n        </section>\n      </div>\n'+read("src/update-panel.html")],
  ["第一次帶領教師研習","第一次使用 Mac 教師主機"],["開啟教師研習簡報","開啟 Mac 操作說明"],
  ["用瀏覽器離線閱讀。可按方向鍵翻頁，也可以從目錄直接查看各項功能的操作示範。","未經 Apple 公證。請先備份，再到「軟體更新」下載並核對更新檔，最後在 Finder 完成安裝。"]
]);
adapt("style.css", [["#notice {", "#notice:not(.warning) {"]]);
adapt("ui.js",[
  [/  until,\n|    until = 0;\n|    tick\(\);\n|    if \(id === "Https".*\n|^\$\("accessMode"\).*\n|^  "(trust|refresh|file|profile)",\n|^      (refresh|checkTrust|trust): .*\n/gm,""],
  [/function input\(\) \{[\s\S]*?(?=function setup)/,read("src/connection-ui.mjs")],
  [/    \$\("accessMode"\).value = data\.accessMode[\s\S]*?(?=    \$\("ipad"\).value)/,'    $("lanConsent").checked = false;\n'],
  ['!!data.managed || !!data.limitedIP','!!data.limitedIP'],
  ['for (const id of ["cert", "board"]) $(id).removeAttribute("src");','$("board").removeAttribute("src");'],
  [/function tick\(\)[\s\S]*?(?=\$\("padSave"\).onclick)/,""],
  [/      start: \$\("accessMode"\).*\n/,'      start: "核對專屬網址與 Let’s Encrypt 公開憑證…",\n'],
  [/    const openOrTrust = [\s\S]*?(?=    const row = selectedRow\(\);)/,
    '    if (cmd === "openBoard") return await invoke("openBoard", value);\n'],
  [/            row\?\.restricted \? "" : \$\("ipad"\)[\s\S]*?(?=            \$\("lanConsent"\).checked)/,
    '            $("ipad").value.trim(), false, "dynv6",\n'],
  ['(!snapshot?.registered && $("accessMode").value === "dynv6")','!snapshot?.registered'],
  [/    if \(cmd === "profile"\)[\s\S]*?(?=    if \(cmd === "stop"\) \{)/,""],
  ['原 IP 模式換址後請更新憑證，專屬網址請重掃。','重啟後請重掃專屬網址的 QR Code。'],
  ['更換 IP 後，專屬網址請重掃，原 IP 模式請更新憑證和捷徑。','重新啟動後請重掃專屬網址的 QR Code。'],
  ['    if (cmd === "start") {\n      view(true);',
    '    if (cmd === "start") {\n      if (!r.publicTLS || !r.classroom) throw Error("未取得專屬網址，請重新啟動。");\n      view(true);'],
  [/      \$\("batch"\).hidden[\s\S]*?(?=      \$\("board"\).src)/,
   '      $("trustState").textContent = "專屬網址已驗證，無需安裝憑證。";\n' +
   '      if (r.warning) notice(r.warning,true);\n' +
   '      $("boardTitle").textContent = r.limited ? "單台 iPad 連線" : "全班掃碼登入";\n'],
  [/        \(r\.publicTLS[\s\S]*?(?=      \$\("google"\).textContent)/,
   '        (r.limited ? "　專屬網址已驗證，限指定 iPad。" : "　專屬網址已驗證，請掃當次邀請碼。");\n'],
  [/      \$\("localCert"\).hidden.*\n      applyCertificate\(r\);\n|    if \(cmd === "refresh"\) applyCertificate\(r\);\n/g,""],
  ['await openOrTrust("openBoard");','await invoke("openBoard");'],
  ['      choice = row;', '      if (selectedRow() !== row) $("lanConsent").checked = false;\n      choice = row;'],
  [/row\.restricted\s*\? "已核准公網 IP · 全班掃碼"[\s\S]*?: "區域網路",/,'row.publicAddress ? "真實 IP · 公網 IPv4" : "虛擬 IP · 私有 IPv4",'],
  ['在家備課可直接使用目前的網路。學生加入時，請選擇學生裝置能連到的網卡。','請選擇可連上網際網路、學生也能連到的實體網卡（真實 IP 或虛擬 IP）。'],
  [/button:not\(#drivePanel button, \.backupGrid button\)/g,"button:not(#drivePanel button, .backupGrid button, #Updates button)"],
  ['$("padSave").onclick', '$("openSafari").onclick = () => execute("openBoard", "safari");\n' +
   '$("openChrome").onclick = () => execute("openBoard", "chrome");\n$("padSave").onclick'],
  ['function notice(message = "") {','function notice(message = "", warning = false) {\n  $("notice").classList.toggle("warning", warning);'],
  ['請按 Ctrl+C 複製', '請按 ⌘C 複製'],
  [/^ *Updates: .*\n|^ *if \(data\.updatesDirectory\).*\n|^ *updateButtons\(\);\n|^ *const fromUpdates = .*\n|^ *if \(fromUpdates\).*\n|^ *"updateFolder",\n/gm,""],
  ["const pages = {",'const pages = {\n  Updates: ["MYPAD · MACOS", "軟體更新", "檢查與下載期間可繼續授課。"],'],
  [/let updating = ""[\s\S]*?(?=window.pilot.change\()/,""],
  [/  if \(typeof m.updateProgress[\s\S]*?(?=  if \(m.offline\))/,
    '  if (Number.isInteger(m.macPercent)) showMacProgress(m.macPercent);\n']
]);
writeFileSync(app+"/desktop/ui.js",read(app+"/desktop/ui.js")+"\n"+read("src/update-ui.mjs"));
adapt("drive-ui.js",[
  ["請在瀏覽器完成授權，或按「取消授權」。","請在瀏覽器完成授權。若詢問是否打開「MyPad」，請選擇打開。若顯示連線不安全，請返回並按「取消授權」。"],
  ["缺少設定","Drive 設定異常"],
  ["缺少 Drive 授權設定，請使用完整的 MyPad 安裝程式。","請換裝含 Drive 的完整 Mac 版。仍可使用下方本機 ZIP 備份與還原。"]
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
      protocols:[{name:"MyPad Google Drive",role:"Viewer",schemes:[driveProtocol]}],
    directories:{output:"../../out"},
    files:["desktop/**/*","pilot/**/*","base/**/*","!base/board/src/server/software-updates.mjs","package.json"],
    extraResources:[{from:"MyPad-Mac.html",to:"MyPad-Mac.html"},
      {from:"resources/drive-desktop.json",to:"drive-desktop.json"}],
    mac:{target:"dir",identity:null,minimumSystemVersion:"13.0",category:"public.app-category.education",
      extendInfo:{NSLocalNetworkUsageDescription:"讓同一校園內的師生透過安全連線開啟這台 Mac 上的 MyPad 教室。"}}
  }
});
if(!process.argv.includes("--reuse") || !existsSync(app+"/node_modules/express"))
  execFileSync(process.execPath,[process.env.npm_execpath,"ci","--ignore-scripts","--omit=optional","--no-audit","--no-fund"],{cwd:app,stdio:"inherit"});
// 固定參考版本，對組裝後的來源套用雙網卡變更。來源不符即中止建置。
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/dual-ip.patch"],{stdio:"inherit"});
// 只套用到固定版本的組裝目錄。基準改動時須重新檢查啟動流程。
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/startup.patch"],{stdio:"inherit"});
// 僅更新組裝後的教師登入與教室入口，沿用固定上游來源及既有網卡驗證。
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/teacher-network.patch"],{stdio:"inherit"});
const servicePath=app+"/desktop/service.mjs";
writeFileSync(servicePath, read(servicePath).replace("    const app = await startServer({", '    progress("service");\n    const app = await startServer({'));
const htmlPath=app+"/desktop/index.html";
writeFileSync(htmlPath,read(htmlPath).replaceAll("所選內網 IP","所選 IPv4").replaceAll("解析內網 IP","解析所選 IPv4"));
// 固定上游組裝完成後套用啟動狀態區、計時與移除個別同意 IPC。
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/start-status.patch"],{stdio:"inherit"});
// Apply diagnostics to the pinned desktop sources, not the installed Windows app.
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/start-diagnostics.patch"],{stdio:"inherit"});
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/adapter-recovery.patch"],{stdio:"inherit"});
cpSync("src/address-update.mjs", app+"/pilot/address-update.mjs");
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/address-update.patch"],{stdio:"inherit"});
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/switch-network.patch"],{stdio:"inherit"});
cpSync("src/connection-retry.mjs", app+"/pilot/connection-retry.mjs");
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/connection-retry.patch"],{stdio:"inherit"});
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/reconnect.patch"],{stdio:"inherit"});
execFileSync("git",["apply","--directory=.work/mac","--ignore-space-change","tools/address-recovery.patch"],{stdio:"inherit"});
execFileSync("git",["apply","--no-index","--directory=.work/mac","--ignore-space-change","tools/phase-b-host.patch"],{stdio:"inherit"});
cpSync("src/startup-diagnostics.js", app+"/desktop/startup-diagnostics.js");
for(const file of ["main.mjs","ui.js","drive-ui.js","startup-diagnostics.js"]) execFileSync(process.execPath,["--check",app+"/desktop/"+file]);
await import("../.work/mac/desktop/service.mjs");
