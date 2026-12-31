import {execFileSync} from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join } from "node:path";

// Keep the pinned engine untouched. Patch the editable Mac sources, then build
// the client once so the packaged page uses the same hints and Drive messages.
export async function stageBoardClient(upstream, board) {
  const web = join(board, "src/web"), referenceWeb = join(upstream, "src/web");
  copyFileSync("src/unsaved-changes.js", join(web, "unsaved-changes.js"));
  copyFileSync("src/board-shortcuts.mjs", join(web, "board-shortcuts.mjs"));
  const edits = {
    "ai-client.js": [["'已選取，請按 Ctrl+C 複製。'", "boardHints.ai"]],
    "presentation-client.js": [['"請按 Ctrl+C 複製網址。"', "boardHints.presentation"]],
    "share-invitation.js": [["'已選取最新分享文字，請按 Ctrl+C 或長按複製。'", "boardHints.invitation"]],
    "share-client.js": [['"請按 Ctrl+C，或長按選取內容複製。"', "boardHints.share"]],
    "wall-ink-client.js": [
      ["復原 (Ctrl+Z)", "復原"],
      ["重做 (Ctrl+Y)", "重做"],
      ["const launch=document.createElement('button');",
       "ui.getElementById('undo').title=boardHints.undo;\nui.getElementById('redo').title=boardHints.redo;\n$&"],
    ],
  };
  for (const [file, replacements] of Object.entries(edits)) {
    const target = join(web, file);
    let js = readFileSync(target, "utf8");
    for (const [old, replacement] of replacements) {
      if (js.split(old).length !== 2) throw Error("Review shortcut hints in " + file);
      js = js.replace(old, replacement);
    }
    writeFileSync(target, 'import { boardHints } from "./board-shortcuts.mjs";\n' + js);
  }

  // Use the reference build's exact dependency tree, including pilot/client.js.
  execFileSync("git", ["apply","--no-index","--ignore-space-change","--directory=.work/mac/base/board","tools/phase-b.patch"], {stdio:"inherit"});
  copyFileSync("src/class-tools.js",join(web,"class-tools.js"));
  execFileSync("git", ["apply","--no-index","--ignore-space-change","--directory=.work/mac/base/board","tools/phase-c.patch"], {stdio:"inherit"});
  for(const name of ['lesson.js','lesson-client.js','lesson-rules.js'])
    copyFileSync(join('src',name),join(web,name));
  const { build } = createRequire(join(upstream, "package.json"))("esbuild");
  const { outputFiles, metafile } = await build({
    entryPoints: [join(referenceWeb, "client.js")],
    bundle: true, format: "iife", platform: "browser", target: "es2022",
    loader: { ".jpg": "dataurl" }, write: false, minify: true, metafile: true,
    plugins: [{ name: "mac-board", setup(b) {
      b.onResolve({filter:/^\.\/lesson(?:-client|-rules)?\.js$/},({path})=>({path:join(referenceWeb,basename(path))}));
      b.onResolve({filter:/^\.\/class-tools\.js$/},()=>({path:join(web,"class-tools.js")}));
      b.onResolve({ filter: /^\.\/model-key\.js$/ }, () => ({ path: join(referenceWeb, "model-key.js") }));
      b.onResolve({ filter: /^\.\/learning(?:-client|-rules|-style)?\.js$/ }, ({path}) => ({path:join(referenceWeb,basename(path))}));
      b.onResolve({ filter: /^\.\/participation(?:-client|-data|-style)?\.js$/ }, ({path}) => ({path:join(referenceWeb,basename(path))}));
      b.onResolve({ filter: /^\.\/unsaved-changes\.js$/ }, () => ({ path: join(web, "unsaved-changes.js") }));
      b.onResolve({ filter: /^\.\/board-shortcuts\.mjs$/ }, () => ({ path: join(web, "board-shortcuts.mjs") }));
      b.onLoad({ filter: /[/\\]src[/\\]web[/\\][^/\\]+\.js$/ }, ({ path }) => {
        if (dirname(path) !== referenceWeb) return;
        return { contents: readFileSync(join(web, basename(path)), "utf8") };
      });
    } }],
  });
  const inputs = Object.keys(metafile.inputs);
  if (!inputs.some(file => file.endsWith("/board-shortcuts.mjs")))
    throw Error("Mac shortcut hints missing from the browser bundle");
  if (inputs.some(file => /@firebase\/|firebase-client|classroom-client/.test(file)))
    throw Error("Unexpected Firebase service included in browser bundle");
  // INK-01: the pinned page already embeds its CSS. Keep both copies in sync.
  const fullHeight = (source) => {
    const rule = "body:has(> #board.has-ink:not([hidden])) { min-height: var(--ink-page-height, 0px); }";
    if (source.split(rule).length !== 2) throw Error("Review upstream ink height rule");
    return source.replace(rule, "body:has(> #board.has-ink:not([hidden])) { min-height: max(100vh, var(--ink-page-height, 0px)); }");
  };
  const css = join(web, "styles.css");
  writeFileSync(css, fullHeight(readFileSync(css, "utf8")));
  const dist = join(board, "dist/index.html");
  const html = fullHeight(readFileSync(dist, "utf8"));
  const pdf = html.indexOf("globalThis.MYPAD_PDF_DATA=");
  const start = html.indexOf(";\n", pdf);
  const end = html.indexOf("</script>", start);
  if (pdf < 0 || start < 0 || end < start || !html.startsWith("(()=>{", start + 2))
    throw Error("Review the reference board client boundary");
  writeFileSync(dist, html.slice(0, start + 2) + outputFiles[0].text.replace(/<\/script/gi, "<\\/script") + html.slice(end));
}
