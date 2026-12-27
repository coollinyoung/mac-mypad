import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const { webkit } = createRequire(new URL("../.work/upstream/package.json", import.meta.url))("playwright");

test("INK-01 short boards keep their background and long ink remains scrollable", async (t) => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const css = readFileSync(".work/mac/base/board/src/web/styles.css", "utf8");
  assert.ok(readFileSync(".work/mac/base/board/dist/index.html", "utf8").includes("min-height: max(100vh, var(--ink-page-height, 0px));"));
  await page.setContent('<style>' + css + '</style><main id="board"></main>');
  const height = () => page.locator("body").evaluate(el => el.getBoundingClientRect().height);
  assert.equal(await height(), 900);
  await page.locator("#board").evaluate(el => el.classList.add("has-ink"));
  for (const [extent, expected] of [["", 900], ["360px", 900], ["1420px", 1420]]) {
    await page.evaluate(px => document.body.style.setProperty("--ink-page-height", px), extent);
    assert.equal(await height(), expected);
  }
  await page.setViewportSize({ width: 900, height: 1500 });
  assert.equal(await height(), 1500);
  await page.locator("#board").evaluate(el => el.classList.remove("has-ink"));
  assert.equal(await height(), 1500);
});
