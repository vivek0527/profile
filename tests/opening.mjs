import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL,
  timeout: 25000,
});
const url = pathToFileURL("Vivek-Portfolio.html").href;
try {
  for (const width of [1440, 390]) {
    const p = await b.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
    });
    p.setDefaultTimeout(6000);
    await p.route("https://api.github.com/**", (r) => r.abort());
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(url);
    const intro = p.locator(".opening");
    await intro.waitFor();
    await p.waitForTimeout(1220);
    await p.screenshot({ path: ".buildcheck/open" + width + ".png" });
    await intro.waitFor({ state: "hidden" });
    await p.locator(".replayIntro").click();
    await intro.waitFor();
    await intro.getByRole("button", {name:"Skip intro"}).click();
    await intro.waitFor({ state: "hidden" });
    assert(await p.evaluate(() => scrollY < 5), "replay landed below top");
    await p.reload();
    await intro.waitFor();
    await p.keyboard.press("Escape");
    await intro.waitFor({ state: "hidden" });
    await p.goto(url + "#experience");
    await p.reload();
    await p.locator(".journey").waitFor({ state: "attached" });
    assert(!(await intro.isVisible()));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(url);
    await p.reload();
    await p.locator("h1").waitFor();
    assert(!(await intro.isVisible()));
    assert.deepEqual(errors, []);
    console.log(
      width,
      "opening, replay, skip, Escape, direct link and reduced motion passed",
    );
    await p.close();
  }
} finally {
  await b.close();
}

