import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const url = pathToFileURL("Vivek-Portfolio.html").href;
try {
  for (const width of [1440, 375]) {
    const p = await b.newPage({ viewport: { width, height: 920 } });
    p.setDefaultTimeout(7500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://api.github.com/**", (r) => r.abort());
    await p.goto(url + "#about");
    await p.locator(".badges").getByText("PyTorch").click();
    await p
      .locator(".skillStory")
      .getByText("Rice Variety Classification")
      .waitFor();
    for (const [index, slug] of [
      "digital-campus",
      "travelbuddy",
      "rice-varieties",
      "pancreatic-ct",
      "saral-biz",
      "project-zero",
      "sunshine",
    ].entries()) {
      await p.goto(url + "#!/projects/" + slug + "/#experiment");
      const board = p.locator(".experimentBoard");
      await board.waitFor();
      const output = board.locator("output");
      const before = await output.textContent();
      if (index === 0) await board.getByText("Other college").click();
      if (index === 1) await board.getByText("Check against catalogue").click();
      if (index === 2) await board.locator("select").selectOption("0");
      if (index === 3) await board.getByText("Group by patient").click();
      if (index === 4) await board.locator("input").first().press("ArrowRight");
      if (index === 5)
        await board.getByText("Signed in", { exact: true }).click();
      if (index === 6) {
        await board.locator("input").press("ArrowRight");
        assert.equal(await board.locator("input").inputValue(), "56");
      } else assert.notEqual(await output.textContent(), before);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        slug,
      );
      if (index === 1 || index === 3) {
        await p.waitForTimeout(540);
        await p
          .locator(".experiment")
          .screenshot({ path: ".buildcheck/example" + index + width + ".png" });
      }
      if (index === 0) {
        await p.locator("#architecture").getByText("Play steps").click();
        await p
          .locator("#architecture")
          .getByText("Pause", { exact: true })
          .click();
      }
      console.log(width, slug, "passed");
    }
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await b.close();
}
