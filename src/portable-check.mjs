// Called only by --pilot-smoke, on a fresh disposable profile. Exercise actual packaged workers.
import { join } from "node:path";
import { mkdtempSync } from "node:fs";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { Store, randomId } from "../base/board/src/server/database.mjs";
import { BoardService } from "../base/board/src/server/boards.mjs";
import { TeacherDrive } from "../base/board/src/server/teacher-drive.mjs";
import { readDesktopClient } from "../base/board/src/server/drive-client.mjs";
import { registerDriveReturn } from "../base/board/src/server/drive-return.mjs";
import { backupFolder } from "../pilot/local-backup.mjs";
import { desktopActions, restoreClassroom } from "./drive.mjs";

// Exercise the installed main-process listener without signing in or sending a URL to another app.
export function driveReturnCheck(electronApp, resources) {
  const state=randomId();
  const {client_id}=readDesktopClient(join(resources,"drive-desktop.json")).installed;
  let received=0, prevented=0;
  const pending=registerDriveReturn(client_id,state,params=>{
    if (params.get("error")==="access_denied") received++;
    return false;
  });
  try {
    const url=pending.redirect+"?error=access_denied&state="+state;
    const event={preventDefault(){prevented++;}};
    electronApp.emit("open-url",event,url);
    electronApp.emit("open-url",event,url);
    return received===1 && prevented===2;
  } finally {
    pending.close();
  }
}

export async function portableCheck(){
  const parent=mkdtempSync(join(tmpdir(),"mac-zip-probe-"));
  const directory=join(parent,"boards","fixture");
  const store=new Store(directory), boards=new BoardService(store);
  const teacher={sub:"ntpc:"+"d".repeat(64),name:"試辦教師",email:"teacher@example.invalid",authProvider:"ntpc"};
  boards.initialize(teacher);
  let selected;
  const app={store,boards,prepareUpdate:async()=>{},cancelUpdate:()=>{}};
  app.drive=new TeacherDrive(store,boards,{},null,{
    fetcher(){throw Error("Network forbidden in package self-test");},
    restoreBackup:input=>restoreClassroom(app,input,async()=>true,async()=>{
      await app.drive.close();
      store.close();
    })
  });
  const run=desktopActions(app,{},async()=>selected);
  const {name}=await run("driveExportZip",null,"612");
  assert.match(name,/^612-MyPad-\d{8}-1\.zip$/);
  selected=join(backupFolder(directory),name);
  boards.call("","createBlankBoard",[{operationId:randomId(),title:"After snapshot"}],teacher,"https://127.0.0.1:8943");
  assert.equal(store.boards().length,2);
  assert.equal((await run("driveImportZip")).cancelled,false);
  const restored=new Store(directory);
  try {
    assert.equal(restored.boards().length,1);
    assert.equal(restored.setting("owner").sub,teacher.sub);
    assert.equal(restored.db.prepare("PRAGMA integrity_check").get().integrity_check,"ok");
  } finally { restored.close(); }
}
