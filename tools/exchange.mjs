// Cross-OS interchange test. No access to any installed MyPad profile, accounts, or external APIs.
import assert from "node:assert/strict";
import path from "node:path";
import os from "node:os";
import { mkdtempSync, readFileSync, readdirSync, mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [edition, action, peer] = process.argv.slice(2);
assert(["windows","mac"].includes(edition) && ["export","restore"].includes(action));
assert(["windows","mac"].includes(peer) && peer !== edition);
if (process.env.GITHUB_ACTIONS) assert.equal(process.platform,edition==="mac"?"darwin":"win32");
const root = edition==="mac" ? "../.work/mac/" : "../.work/upstream/";
const source = root + (edition==="mac" ? "base/board/src/" : ".local/board/src/");
const { Store, randomId } = await import(source+"server/database.mjs");
const { BoardService } = await import(source+"server/boards.mjs");
const { TeacherDrive } = await import(source+"server/teacher-drive.mjs");
const { boardZip, boardPrefix, keepCopy, vaultPath } = await import(source+"server/board-backup.mjs");
const { openCourseArchive } = await import(source+"web/course-archive.js");
const { validateTeacherCourse } = await import(source+"web/teacher-course.js");
const { desktopActions, restoreClassroom } = await import(root+"desktop/drive.mjs");
const { backupFolder } = await import(root+"pilot/local-backup.mjs");
const { localHostID } = await import(root+"desktop/registration.mjs");
const { hash } = await import(source+"server/database.mjs");
const { IdentityLinks } = await import(source+"server/identity-links.mjs");
const { completeLogin, loginManager } = await import(root+"pilot/roles.mjs");
for (const provider of ["ntpc", "google"]) {
const work=mkdtempSync(path.join(os.tmpdir(),"MyPad-test-"));
const sender = action==="export" ? edition : peer;
const label="自然課・資料交換 "+sender;
const content=Buffer.from("雙向備份測試 "+sender+" 備份附件 ①");
const origin=edition==="mac"?"https://10.0.0.7:8943":"https://10.1.0.8:8943";
const out=path.resolve("exchange",sender);
const full=path.join(out,provider+"-server.zip"), pad=path.join(out,provider+"-pad.zip");
const checksums=path.join(out,provider+"-sha256.json");
const digest=file=>createHash("sha256").update(readFileSync(file)).digest("hex");
// Model verified claims without contacting a provider. NTPC claims are portable.
// Google has a host-scoped subject, even when the same teacher logs in.
const setup = (n,foreign=false)=>{
  const directory=path.join(work,n);
  const store=new Store(directory), boards=new BoardService(store);
  const host=localHostID(hash("fixture-only/"+(foreign?"unrelated":provider==="google"?"same":edition)).slice(0,43));
  const subject = provider==="google" ? "google:"+hash(JSON.stringify([host,"synthetic-provider-id"])) :
    "https://teacher.invalid/id/"+(foreign?"different":"same");
  const teacher=new IdentityLinks(store).resolve(provider,subject,{name:"隔離教師",email:"test@example.invalid"});
  loginManager(store,boards).initialize();
  completeLogin(store,teacher);
  assert.equal(store.setting("owner").sub,teacher.sub);
  assert(boards.canCreate(teacher));
  store.setSetting("shareOrigin",origin);
  const app={store,boards,prepareUpdate:async()=>{},cancelUpdate:()=>{}};
  let confirm=false, selected, closed=false;
  const shutdown=async()=>{await app.drive.close();store.close();closed=true;};
  app.drive=new TeacherDrive(store,boards,{},null,{
    fetcher(){throw Error("Network forbidden in local ZIP test");},
    restoreBackup:input=>restoreClassroom(app,input,async()=>confirm,shutdown)
  });
  const run=desktopActions(app,{},async()=>selected);
  const call=(name,...args)=>boards.call("",name,args,teacher,origin);
  return {directory,store,boards,shutdown,run,call,teacher,
    restore(file,yes){selected=file;confirm=yes;return run("driveImportZip");},
    get closed(){return closed;}};
};
if(action==="export"){
  mkdirSync(out,{recursive:true});
  const f=setup("classroom");
  assert.equal(f.run instanceof Function,true);
  const a=f.call("uploadAttachment",{id:randomId(),name:"教材.txt",mime:"text/plain",base64:content.toString("base64")});
  f.call("submitPost",{operationId:randomId(),title:label,body:"課堂觀察",sectionId:"share",attachmentIds:[a.id]});
  const row=f.store.board("");
  row.data.title=label;
  f.store.saveBoard(row);
  f.call("createBlankBoard",{operationId:randomId(),title:"另一個班"});
  f.store.put("sessions","synthetic",{marker:"DO_NOT_RESTORE"});
  const {name}=await f.run("driveExportZip",null,"612");
  assert.match(name,/^612-MyPad-\d{8}-1\.zip$/);
  const saved=path.join(backupFolder(f.directory),name);
  assert.equal(path.basename(path.dirname(saved)),"Server");
  copyFileSync(saved,full);
  const staging=path.join(work,"single.zip");
  await boardZip(f.boards,row,f.teacher,staging);
  const one=await keepCopy(f.directory,staging,boardPrefix(label),1,true);
  const dest=vaultPath(f.directory,true);
  assert.equal(path.basename(dest),"Pad");
  copyFileSync(path.join(dest,one),pad);
  await f.shutdown();
  writeFileSync(checksums,JSON.stringify([digest(full),digest(pad)]));
} else {
  assert.deepEqual([digest(full),digest(pad)],JSON.parse(readFileSync(checksums)));
  const foreign=setup("different-host",true);
  await assert.rejects(foreign.restore(full,true),{code:"DRIVE_OWNER"});
  assert.equal(foreign.store.boards().length,1);
  const readPad=filepath=>openCourseArchive(new Blob([readFileSync(filepath)]),{validate:validateTeacherCourse});
  await assert.rejects(readPad(full));
  const {manifest,blobs}=await readPad(pad);
  const {boardId}=foreign.call("beginTeacherCourseImport",{manifest,operationId:randomId(),title:label});
  for(const item of manifest.files){
    const bytes=Buffer.from(await blobs.get(item.key).arrayBuffer());
    foreign.call("uploadTeacherCourseFile",boardId,item.key,{offset:0,base64:bytes.toString("base64")});
  }
  foreign.call("finishTeacherCourseImport",boardId);
  const check=(s,id)=>{
    const {data}=s.board(id);
    assert.equal(data.posts[0].title,label);
    assert.equal(data.posts[0].body,"課堂觀察");
    assert.deepEqual(readFileSync(s.filePath(data.assets[0].fileId)),content);
  };
  check(foreign.store,boardId);
  assert.equal(foreign.store.board("").data.posts.length,0);
  await foreign.shutdown();
  const f=setup("target");
  const broken=path.join(work,"broken.zip");
  writeFileSync(broken,readFileSync(full).subarray(0,45));
  await assert.rejects(f.restore(broken,true));
  await assert.rejects(f.restore(pad,true));
  assert((await f.restore(full,false)).cancelled);
  assert.equal(f.store.boards().length,1);
  assert.equal((await f.restore(full,true)).cancelled,false);
  assert(f.closed && readdirSync(work).some(x=>x.startsWith("target-before-restore-")));
  const restored=new Store(f.directory);
  assert.equal(restored.boards().length,2);
  assert.equal(restored.setting("owner").sub,f.teacher.sub);
  assert(new BoardService(restored).canCreate(f.teacher));
  assert.equal(restored.setting("shareOrigin"),origin);
  assert.equal(restored.db.prepare("PRAGMA integrity_check").get().integrity_check,"ok");
  assert.equal(restored.db.prepare("SELECT count(*) n FROM records").get().n,0);
  check(restored,"");
  restored.close();
}
console.log("PASS",process.platform,edition,action,sender,provider,"Server",digest(full),"Pad",digest(pad));
}
