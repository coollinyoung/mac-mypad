// Never publish. Verify binaries after mounting exactly the DMG we will upload.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync, symlinkSync, copyFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { resolve, join, basename } from "node:path";
import assert from "node:assert/strict";
import { checkDriveResource } from "./drive-resource.mjs";
import { readDesktopClient } from "../src/drive-client.mjs";
import { driveScheme } from "../src/drive-return.mjs";
if (process.platform !== "darwin") throw Error("Run this target on a Mac.");
const run = (exe, ...args) => execFileSync(exe,args,{encoding:"utf8",stdio:["ignore","pipe","inherit"]}).trim();
const dir = resolve("out");
mkdirSync(dir,{recursive:true});
const release = JSON.parse(readFileSync("package.json","utf8")).version;
const image = join(dir,"MyPad-macOS-"+release+"-universal.dmg");
const verifyOnly = process.argv.includes("--verify-only");
console.log("Mac runner", process.arch);
if(verifyOnly){
  assert.equal(process.arch,"x64");
  const expected=readFileSync(image+".sha256","utf8").split(" ")[0];
  assert.equal(createHash("sha256").update(readFileSync(image)).digest("hex"),expected);
} else {
assert.equal(process.arch,"arm64");
checkDriveResource(resolve(".work/mac/resources"));
const cli = resolve(".work/upstream/.local/board/node_modules/electron-builder/cli.js");
execFileSync(process.execPath,[cli,"--mac","--universal","--dir","--publish","never"],{
  cwd:resolve(".work/mac"),stdio:"inherit",env:{...process.env, CSC_IDENTITY_AUTO_DISCOVERY:"false"}
});
const app = join(dir,"mac-universal","MyPad.app");
assert(existsSync(app),"Missing universal bundle");
checkDriveResource(join(app,"Contents/Resources"));
// Test identity only. No Developer ID, notarization, entitlements or global security exceptions.
run("codesign","--force","--deep","--sign","-","--timestamp=none",app);
const layout = join(dir,"image");
mkdirSync(layout);
run("ditto",app,join(layout,"MyPad.app"));
symlinkSync("/Applications",join(layout,"Applications"));
copyFileSync("src/help.html",join(layout,"Mac 安裝與操作說明.html"));
run("hdiutil","create","-volname","MyPad "+release,"-srcfolder",layout,"-format","UDZO","-fs","HFS+",image);
}
run("hdiutil","verify",image);
const mount = mkdtempSync(join(tmpdir(),"mac-mypad-mount-"));
run("hdiutil","attach","-readonly","-nobrowse","-mountpoint",mount,image);
try {
  const bundled = join(mount,"MyPad.app");
  checkDriveResource(join(bundled,"Contents/Resources"));
  const oauth = readDesktopClient(join(bundled,"Contents/Resources/drive-desktop.json"));
  assert.equal(run("plutil","-extract","NSPrincipalClass","raw",join(bundled,"Contents/Info.plist")),"AtomApplication");
  const types = JSON.parse(run("plutil","-extract","CFBundleURLTypes","json","-o","-",join(bundled,"Contents/Info.plist")));
  assert.ok(types.some(type=>type.CFBundleURLSchemes?.includes(driveScheme(oauth.installed.client_id))),
    "Missing MyPad Google Drive return scheme");
  run("codesign","--verify","--strict","--deep",bundled);
  const exe = join(bundled,"Contents/MacOS/MyPad");
  const fw = join(bundled,"Contents/Frameworks");
  const paths = [exe,join(fw,"Electron Framework.framework/Electron Framework")];
  for (const d of readdirSync(fw).filter(x=>x.endsWith(".app"))) paths.push(join(fw,d,"Contents/MacOS",basename(d,".app")));
  assert(paths.length>=3);
  for (const item of paths){
    const arch = run("lipo","-archs",item).split(/\s+/).sort();
    assert.deepEqual(arch,["arm64","x86_64"]);
    console.log(basename(item),arch.join(" "));
  }
  const version=run("plutil","-extract","CFBundleShortVersionString","raw",join(bundled,"Contents/Info.plist"));
  assert.equal(version,release);
  assert.deepEqual(readFileSync(join(mount,"Mac 安裝與操作說明.html")),readFileSync("src/help.html"));
  const scratch=mkdtempSync(join(tmpdir(),"mac-mypad-test-"));
  const r=spawnSync(exe,["--pilot-smoke"],{timeout:90000,encoding:"utf8",stdio:"inherit",env:{...process.env,TMPDIR:scratch}});
  const report = join(scratch,"mac-pilot-check-"+r.pid+".json");
  if(!existsSync(report)) throw Error("No app smoke report: "+(r.error?.message || r.status || r.signal));
  const check=JSON.parse(readFileSync(report,"utf8"));
  console.log(check);
  assert.equal(check.macUpdatePanel,true);
  assert.equal(check.driveAvailable,true);
  assert.equal(check.driveReturn,true);
  assert.equal(check.publicOnly,true);
  assert.equal(r.status,0);
  assert(check.ok && check.restart && check.zipRoundTrip && check.https==="verified" && check.qr && check.loginRoles && check.board===version && check.ui && check.launcher && check.freshCertificateUntrusted);
} finally {
  run("hdiutil","detach",mount);
}
const sha=createHash("sha256").update(readFileSync(image)).digest("hex");
if(!verifyOnly) writeFileSync(image+".sha256",sha+"  "+basename(image)+"\n");
console.log("Verified DMG SHA-256",sha);
