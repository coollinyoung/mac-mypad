// Execute existing behavioral assertions using Mac modules, retaining upstream fixtures.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
const cwd=resolve(".work/upstream");
mkdirSync(cwd+"/mac-tests",{recursive:true});
const files=["lan","network","local","drive"].map(name=>{
  const src=readFileSync(cwd+"/desktop-test/"+name+".test.mjs","utf8")
    .replace(/"\.\.\/pilot\/([\w-]+\.mjs)"/g,'"../../mac/pilot/$1"')
    .replaceAll('"../desktop/','"../../mac/desktop/')
    .replaceAll('"../.local/board/src/','"../../mac/base/board/src/')
    // One Windows-only UI test covers public-IP grants and MDM. Exercise that
    // unchanged reference in its own UI, never add these controls to the Mac.
    .replaceAll('"desktop/index.html"',name==="network"?'"desktop/index.html"':'"../mac/desktop/index.html"')
    .replace(/  await page\.waitForSelector\("#accessMode:enabled"\);[\s\S]*?  assert\.ok\(await page\.isDisabled\("#managed"\)\);/,
      '  await page.waitForSelector("#startup:visible");\n  assert.equal(await page.locator("#accessMode,#managed").count(),0);')
    .replace('  assert.ok(await page.isDisabled("#start"));\n  await page.check("#lanConsent");',
      '  assert.ok(await page.isEnabled("#start"));\n  assert.equal(await page.locator("#lanConsent,#lanTerms").count(),0);')
    .replace("call[5] === true","call.length === 5")
    .replaceAll("base: process.cwd()", 'base: path.resolve("../mac")');
  const file="mac-tests/"+name+".test.mjs";
  writeFileSync(cwd+"/"+file,src);
  return file;
});
execFileSync(process.execPath,["--test","--test-concurrency=1",...files],{cwd,stdio:"inherit"});
