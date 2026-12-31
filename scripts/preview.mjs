import { build } from "esbuild";
import fs from "node:fs";
const read = (path) => fs.readFileSync(path, "utf8");
const dir = "out/_next/static/css/";
const asset = (p, t) =>
  "data:" + t + ";base64," + fs.readFileSync(p).toString("base64");
const css = fs
  .readdirSync(dir)
  .map((f) => read(dir + f))
  .join("\n")
  .replaceAll("/himalaya.webp", asset("public/himalaya.webp", "image/webp"))
  .replace(/\/_next\/static\/media\/[\w.-]+\.woff2/g, (p) =>
    asset("out" + p, "font/woff2"),
  );
const cls = read("out/index.html").match(/<html[^>]*class="([^"]+)"/)[1];
const result = await build({
  entryPoints: ["scripts/entry.jsx"],
  plugins: [
    {
      name: "portable",
      setup(b) {
        b.onResolve({ filter: /^next\/navigation$/ }, () => ({
          path: "navigation",
          namespace: "mock",
        }));
        b.onLoad({ filter: /.*/, namespace: "mock" }, () => ({
          contents:
            'export function notFound(){location.hash="top";throw Error("Unknown case")}',
        }));
        b.onLoad({ filter: /ui\.tsx$/ }, ({ path }) => ({
          loader: "tsx",
          contents: read(path)
            .replace(
              /location.href\s*=\s*results\[0\]\.url/,
              "window.jumpTo(results[0].url)",
            )
            .replace(
              /(['"])\/form\1\s*\+\s*mode\s*\+\s*(['"])\.webp\2/,
              JSON.stringify(
                [0, 1, 2].map((i) =>
                  asset("public/form" + i + ".webp", "image/webp"),
                ),
              ) + "[mode]",
            ),
        }));
      },
    },
  ],
  bundle: true,
  minify: true,
  write: false,
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.SITE_URL": "undefined",
    EMBEDDED_PDF: JSON.stringify(
      asset("public/Vivek_Kumar_Yadav.pdf", "application/pdf"),
    ),
  },
});
const code = result.outputFiles[0].text;
new Function(code);
const html =
  '<!doctype html><html lang="en" class="' +
  cls +
  '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vivek Kumar Yadav | Engineering portfolio</title><style>' +
  css +
  '</style><body><div id="root"></div><script>' +
  code.replace(/<\/script/gi, "<\\/script") +
  "</script></body></html>";
if (!html.includes("data:image/webp")) throw Error("Asset missing");
fs.writeFileSync("Vivek-Portfolio.html", html);
console.log(html.length, "bytes");
