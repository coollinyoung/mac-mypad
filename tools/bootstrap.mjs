// Fresh checkout of the published classroom engine. No developer data or sibling checkout.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const source = resolve(".work/upstream");
const revision = "5d3704f7c862cd5fb40ef415528fca5d57dac45b";
const run = (file, args, capture = false) => execFileSync(file, args, {
  cwd: source, stdio: capture ? "pipe" : "inherit", encoding:"utf8",
  env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_CONFIG_COUNT:"1", GIT_CONFIG_KEY_0:"core.autocrlf", GIT_CONFIG_VALUE_0:"false", MYPAD_SOURCE: resolve(".work/board-source") }
});
if (existsSync(source)) throw Error("Please use a fresh checkout for bootstrap");
mkdirSync(source, { recursive: true });
run("git", ["init", "-q"]);
run("git", ["config", "core.autocrlf", "false"]);
run("git", ["fetch","--depth=1","--no-tags","https://github.com/coollinyoung/cloudlogin-mypad.git",revision]);
if (run("git", ["rev-parse","FETCH_HEAD"],true).trim() !== revision) throw Error("Incorrect base");
run("git", ["checkout","-q","--detach",revision]);
const npm = (...args) => run(process.execPath, [process.env.npm_execpath, ...args]);
npm("ci","--ignore-scripts","--no-audit","--no-fund");
run("git",["init","--bare","-q",process.cwd()+"/.work/board-source"]);
run("git",["-C",resolve(".work/board-source"),"fetch","--depth=1","https://github.com/coollinyoung/mypad-standalone.git","refs/tags/v1.0.44"]);
if (run("git", ["-C",resolve(".work/board-source"),"rev-parse","FETCH_HEAD"],true).trim() !== "b5221d0f25d1870ea582b7836764e3da7f9fa992") throw Error("Incorrect engine");
// The archived board lock names two nonexistent tarballs, with the SHA-512 of 1.0.4.
// Fix the copy after extraction, leaving both integrity values and the source repo intact.
const prep = resolve(source,"tools/prepare-board.mjs");
const insertion = 'const manifest = JSON.parse';
const prepare = readFileSync(prep, "utf8");
if (!prepare.includes(insertion)) throw Error("Unexpected board bootstrap");
writeFileSync(prep, prepare.replace(insertion, `
const lockFile = path.join(dir,"package-lock.json");
const lockData = JSON.parse(readFileSync(lockFile));
for (const name of ["call-bound","globalthis"]) {
  const item = lockData.packages["node_modules/"+name];
  if (item.version !== "1.0.5" || !item.integrity.startsWith("sha512-")) throw Error(name);
  item.resolved = "https://registry.npmjs.org/"+name+"/-/"+name+"-1.0.4.tgz";
  item.version = "1.0.4";
}
writeFileSync(lockFile, JSON.stringify(lockData));
`+insertion));
npm("run","prepare:board");
if (JSON.parse(readFileSync(resolve(source, ".local/board/package.json"))).version !== "1.0.49") throw Error("Unexpected board");

