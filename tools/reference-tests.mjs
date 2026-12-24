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
    .replaceAll('"desktop/index.html"','"../mac/desktop/index.html"')
    .replace('#notice:has-text("Ctrl+C")','#notice:has-text("⌘C")')
    .replaceAll("base: process.cwd()", 'base: path.resolve("../mac")');
  const file="mac-tests/"+name+".test.mjs";
  writeFileSync(cwd+"/"+file,src);
  return file;
});
execFileSync(process.execPath,["--test","--test-concurrency=1",...files],{cwd,stdio:"inherit"});
