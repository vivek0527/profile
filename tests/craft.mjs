import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
try {
  for (const width of [1440, 375]) {
    const p = await b.newPage({ viewport: { width, height: 900 } });
    p.setDefaultTimeout(9000);
    await p.route("https://api.github.com/**", (r) => r.abort());
    await p.goto(pathToFileURL("Vivek-Portfolio.html").href + "#work");
    const cards = p.locator(".playArt");
    await cards.first().waitFor();
    for (const button of await cards.all()) {
      const old = await button.locator("svg[role=img]").elementHandle();
      await button.click();
      assert(await old.evaluate((el) => !el.isConnected));
      await button.locator("svg[role=img]").evaluate((el) => {
        if (!el.getAnimations({ subtree: true }).length)
          throw Error("missing motion");
      });
    }
    await p.waitForTimeout(1350);
    await p
      .locator(".craft")
      .screenshot({ path: ".buildcheck/craft" + width + ".png" });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
    const chip = p.locator(".badges button").first();
    await chip.scrollIntoViewIfNeeded();
    const box = await chip.boundingBox();
    await p.mouse.move(box.x + 15, box.y + 15);
    await p.mouse.down();
    await p.mouse.move(box.x + 86, box.y + 65, { steps: 12 });
    await p.mouse.up();
    await p.locator(".skillStory h4").getByText("TypeScript").waitFor();
    console.log(width, "3 animated cards and dragging passed");
    await p.close();
  }
} finally {
  await b.close();
}

