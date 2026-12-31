import fs from "node:fs";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
const pages = [
  "/",
  ...fs
    .readdirSync("out/projects")
    .filter((s) => fs.existsSync("out/projects/" + s + "/index.html"))
    .map((s) => "/projects/" + s + "/"),
];
assert.equal(pages.length, 8);
for (const route of pages) {
  const h = fs.readFileSync("out" + route + "index.html", "utf8");
  assert(h.includes("<h1") && h.includes("<title>"));
  for (const [, href] of h.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const u = new URL(href, "https://example.org" + route);
    const file =
      "out" +
      decodeURIComponent(u.pathname) +
      (u.pathname.endsWith("/") ? "index.html" : "");
    assert(fs.existsSync(file), route + " missing " + href);
    if (u.hash)
      assert(
        fs.readFileSync(file, "utf8").includes('id="' + u.hash.slice(1) + '"'),
        href,
      );
  }
  console.log(route, gzipSync(h).length, "bytes gzipped HTML");
}
assert(
  fs.readFileSync("out/Vivek_Kumar_Yadav.pdf", "utf8").startsWith("%PDF-"),
);
