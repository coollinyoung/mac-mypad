import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Store } from "../.work/mac/base/board/src/server/database.mjs";
import { BoardService } from "../.work/mac/base/board/src/server/boards.mjs";
import { shortcutHints } from "../.work/mac/base/board/src/web/board-shortcuts.mjs";

const { webkit } = createRequire(new URL("../.work/upstream/package.json", import.meta.url))("playwright");
const html = readFileSync(".work/mac/base/board/dist/index.html", "utf8")
  .replace("<body>", '<body data-view="board">');

test("MAC-15 platform hints follow the browser, including iPad desktop mode", () => {
  assert.match(shortcutHints({ userAgentData: { platform: "macOS" } }).ai, /⌘C/);
  assert.match(shortcutHints({ userAgent: "Mozilla/5.0 (Macintosh)" }).ai, /⌘C/);
  assert.match(shortcutHints({ platform: "Linux x86_64" }).presentation, /Ctrl\+C/);
  for (const device of [{ platform: "MacIntel", maxTouchPoints: 5 }, { platform: "iPhone" },
    { platform: "Linux armv8l", userAgent: "Android" }]) {
    const hints = shortcutHints(device);
    for (const key of ["ai", "presentation", "share", "invitation"]) assert.match(hints[key], /長按/);
    assert.equal(hints.undo, "復原");
    assert.equal(hints.redo, "重做");
  }
});

// Serve only the assembled offline page and a temporary board. No real login,
// external clipboard, network traffic, AI service or presentation upload.
async function openBoard(t, platform, maxTouchPoints) {
  const directory = mkdtempSync(join(tmpdir(), "mypad-shortcuts-"));
  const store = new Store(directory);
  const boards = new BoardService(store);
  const identity = { sub: "ntpc:shortcut-test", name: "測試教師" };
  boards.initialize(identity);
  let browser;
  const errors = [];
  t.after(async () => {
    await browser?.close();
    store.close();
    rmSync(directory, { recursive: true, force: true });
    assert.deepEqual(errors, []);
  });
  browser = await webkit.launch();
  const page = await browser.newPage(maxTouchPoints ?
    { hasTouch: true, isMobile: true, viewport: { width: 820, height: 1180 } } : {});
  page.setDefaultTimeout(5000);
  page.on("pageerror", e => errors.push(e.message));
  const origin = "https://board.test";
  await page.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/") return route.fulfill({ contentType: "text/html; charset=utf-8", body: html });
    if (url.pathname !== "/api/rpc") return route.abort();
    const { name, args } = request.postDataJSON();
    const value = name === "getPublicInfo" ? { ready: true, standalone: true, loginProviders: { ntpc: true } } :
      name === "resumeLogin" ? { token: "fixture", identity } :
      boards.call("", name, args.slice(1), identity, origin);
    await route.fulfill({ json: { ok: true, value } });
  });
  await page.addInitScript(({ platform, maxTouchPoints }) => {
    Object.defineProperties(navigator, {
      platform: { value: platform }, maxTouchPoints: { value: maxTouchPoints },
      userAgentData: { value: undefined },
      clipboard: { value: { async writeText(text) {
        if (!window.allowCopy) throw new DOMException("Denied", "NotAllowedError");
        window.copied = text;
      } } },
    });
  }, { platform, maxTouchPoints });
  await page.goto(origin + "/?view=board");
  await page.waitForSelector("#wallInkButton:visible");
  return page;
}

for (const [device, platform, points, copy, undo, redo] of [
  ["Mac", "MacIntel", 0, "⌘C", "復原 (⌘Z)", "重做 (⇧⌘Z)"],
  ["Windows", "Win32", 0, "Ctrl+C", "復原 (Ctrl+Z)", "重做 (Ctrl+Y)"],
  ["iPad", "MacIntel", 5, "長按", "復原", "重做"],
]) test("MAC-15 assembled board copy fallbacks and ink controls on " + device, async t => {
  const page = await openBoard(t, platform, points);
  const fallback = async (button, field, status) => {
    await page.locator(button).first().click();
    const message = await page.textContent(status);
    assert.ok(message.includes(copy), message);
    assert.equal(await page.locator(field).evaluate(el =>
      document.activeElement === el && el.value.length > 0 &&
      el.selectionStart === 0 && el.selectionEnd === el.value.length), true, field);
  };
  await page.click("#menuButton");
  await page.click('[data-settings-page="tools"]');
  await page.click("#aiAssistantButton");
  await page.fill("#aiTopic", "認識校園植物");
  await fallback("#aiPrompt", "#aiPromptText", "#aiStatus");
  await page.click("#aiClose");
  await page.getByRole("button", { name: "保留草稿", exact: true }).click();
  assert.equal(await page.locator("#aiDialog").isVisible(), false);
  await page.evaluate(() => {
    document.getElementById("presentationResult").hidden = false;
    document.getElementById("presentationURL").value = "https://board.test/download";
    document.getElementById("presentationDialog").showModal();
  });
  await fallback("#presentationCopy", "#presentationURL", "#presentationStatus");
  await page.evaluate(() => document.getElementById("presentationDialog").close());
  await page.click("#menuButton");
  await page.click('[data-settings-page="tools"]');
  await page.click("#shareButton");
  await fallback("#copyInvitation", "#shareInvitationText", "#shareInvitationStatus");
  await fallback('[data-share-action="copy"]', "#shareURL", "#shareStatus");
  await page.evaluate(() => { window.allowCopy = true; });
  await page.click("#copyInvitation");
  assert.equal(await page.evaluate(() => window.copied), await page.inputValue("#shareInvitationText"));
  assert.match(await page.textContent("#shareInvitationStatus"), /已複製/);
  await page.click("#closeShare");
  await page.click("#wallInkButton");
  const ink = page.locator("#wallInkLayer");
  assert.equal(await ink.locator("#undo").getAttribute("title"), undo);
  assert.equal(await ink.locator("#redo").getAttribute("title"), redo);
  if (points) {
    await ink.locator("#ink").tap({ position: { x: 180, y: 150 } });
    await ink.locator("#undo").tap();
    assert.ok(await ink.locator("#redo").isEnabled());
    await ink.locator("#redo").tap();
    assert.ok(await ink.locator("#undo").isEnabled());
  } else {
    const box = await ink.locator("#ink").boundingBox();
    await page.mouse.move(box.x + 180, box.y + 120);
    await page.mouse.down();
    await page.mouse.move(box.x + 260, box.y + 210, { steps: 5 });
    await page.mouse.up();
    assert.ok(await ink.locator("#undo").isEnabled());
    await page.keyboard.press(device === "Mac" ? "Meta+z" : "Control+z");
    assert.ok(await ink.locator("#redo").isEnabled());
    await page.keyboard.press(device === "Mac" ? "Meta+Shift+z" : "Control+y");
    assert.ok(await ink.locator("#undo").isEnabled());
    assert.ok(await ink.locator("#redo").isDisabled());
  }
});
