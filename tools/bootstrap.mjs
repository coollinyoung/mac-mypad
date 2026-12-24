// Fresh checkout of the published classroom engine. No developer data or sibling checkout.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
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
npm("run","prepare:board");
if (JSON.parse(readFileSync(resolve(source, ".local/board/package.json"))).version !== "1.0.49") throw Error("Unexpected board");

