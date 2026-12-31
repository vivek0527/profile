import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import assert from "node:assert/strict";
const srv = createServer((req, res) => {
  let path = new URL(req.url, "http://localhost").pathname;
  path = decodeURIComponent(path);
  let file = resolve(
    "out",
    "." + path + (path.endsWith("/") ? "index.html" : ""),
  );
  if (!file.startsWith(resolve("out") + sep) || !existsSync(file)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.setHeader(
    "Content-Type",
    {
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript",
      ".css": "text/css",
      ".webp": "image/webp",
      ".woff2": "font/woff2",
      ".pdf": "application/pdf",
    }[extname(file)] || "text/plain",
  );
  res.end(readFileSync(file));
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + srv.address().port;
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || undefined,
    timeout: 25000,
  });
  for (const width of [360, 390, 768, 1366, 1920]) {
    const p = await browser.newPage({
      viewport: { width, height: 860 },
      reducedMotion: width === 360 ? "reduce" : "no-preference",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://api.github.com/**", (r) => r.abort());
    for (const route of [
      "/",
      ...readdirSync("out/projects")
        .filter((s) => existsSync("out/projects/" + s + "/index.html"))
        .map((s) => "/projects/" + s + "/"),
    ]) {
      await p.goto(base + route, { waitUntil: "networkidle" });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        route + " overflows at " + width,
      );
      console.log(
        width,
        route,
        await p.evaluate(() =>
          performance
            .getEntriesByType("paint")
            .map((e) => [e.name, e.startTime]),
        ),
      );
      if (route === "/") {
        await p.getByRole("button", { name: "Next form" }).click();
        await p.getByText("02 / Quatrefoil").waitFor();
        await p.getByLabel("Sunset theme").click();
        await p.getByLabel("Sunset theme").click();
        if (width < 1000) {
          await p.getByLabel("Navigation").click();
          await p.keyboard.press("Escape");
        }
        for (const show of await p.locator(".showcase").all())
          await show.locator(".poster").click();
        await p.getByText("Mark student A present").click();
        const first = p.locator(".showcase").first();
        await first.getByText("How it works").click();
        await first.getByText("Next step").click();
        await first.getByRole("heading", { name: "Identity" }).waitFor();
        await first.getByText("Try demo").click();
        await first.getByText("Present · Undo").waitFor();
        await p.getByText("Build sample trip").click();
        await p.getByText("Mock checkout").click();
        await p.getByText("Extract features", { exact: true }).first().click();
        await p.keyboard.press("Control+k");
        await p.locator("dialog input").fill("Prisma");
        await p.keyboard.press("Escape");
        await p.getByLabel("Portal role").selectOption("1");
        await p.getByLabel("Rice variety").selectOption("0");
        await p.getByLabel("Search public projects").fill("sunshine");
        assert.equal(await p.locator(".repo").count(), 1);
        await p.getByText("Recruiter mode").click();
        await p.getByText("Recruiter mode").click();
      } else {
        await p.locator(".nodes button").nth(1).click();
        assert.equal(
          await p.locator(".nodes button").nth(1).getAttribute("aria-pressed"),
          "true",
        );
      }
      assert.deepEqual(errors, []);
    }
    await p.close();
  }
} finally {
  await browser?.close();
  srv.close();
}
