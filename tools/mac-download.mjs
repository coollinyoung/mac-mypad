// Exercise the production Mac updater against the current public release in a disposable directory.
// Never install, replace apps, change system trust or stop a real classroom.
import { macUpdates } from "../src/mac-updates.mjs";
import { mkdtemp, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
assert.equal(process.platform,"darwin");
const cache = await mkdtemp(join(tmpdir(),"myp-update-test-"));
try {
  const expected=process.env.MYPAD_VERIFY_RELEASE;
  const events = [];
  const command = macUpdates({
    current:expected ? "1.0.58" : "1.0.49", cache, progress:()=>{},
    confirm:async () => true,
    stop:async () => events.push("stop"),
    open:async file => {
      assert.equal(file,join(cache,"MyPad-macOS-"+release.latest+"-universal.dmg"));
      assert.ok((await stat(file)).size > 0);
      events.push("open");
    },
    quit:()=>events.push("quit")
  });
  const release = await command("macCheck");
  assert.ok(release.available,release.error);
  if (expected) {
    assert.equal(release.latest,expected);
    const installed=macUpdates({current:expected,cache});
    const check=await installed("macCheck");
    assert.equal(check.latest,expected);
    assert.equal(check.available,false);
    console.log("Checked update",release.current,"to",expected,"and no duplicate update");
  }
  const download = await command("macDownload");
  assert.ok(download.ready,download.error);
  assert.deepEqual(events,[]);
  const result = await command("macInstall");
  assert.ok(result.opened,result.error);
  assert.deepEqual(events,["stop","open","quit"]);
  console.log("Verified public Mac update", process.arch, release.latest, "SHA-256, quarantine, hdiutil");
} finally {
  await rm(cache,{recursive:true,force:true});
}
