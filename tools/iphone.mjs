import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
const cwd=resolve(".work/upstream");
mkdirSync(cwd+"/mac-tests",{recursive:true});
const src=readFileSync(cwd+"/pilot-test/board.test.mjs","utf8")
  .replaceAll('"../pilot/','"../../mac/pilot/')
  .replaceAll('"../desktop/','"../../mac/desktop/')
  .replaceAll('"../.local/board/src/','"../../mac/base/board/src/')
  .replaceAll('".local/board/dist"','"../mac/base/board/dist"');
writeFileSync(cwd+"/mac-tests/board.test.mjs",src);
const runner=readFileSync(cwd+"/tools/verify-iphone.mjs","utf8");
if(!runner.includes("pilot-test/board.test.mjs"))throw Error("Reference iPhone tests have changed");
writeFileSync(cwd+"/mac-tests/iphone.mjs",runner.replace("pilot-test/board.test.mjs","mac-tests/board.test.mjs"));
execFileSync(process.execPath,["mac-tests/iphone.mjs"],{cwd,stdio:"inherit"});
