import sharp from "sharp";
import { TorusKnotGeometry } from "three";
import { mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
// Orthographic depth buffer for the no-WebGL version of the sculpture.
for (const [mode, p, q] of [
  [0, 2, 3],
  [1, 3, 4],
  [2, 2, 5],
]) {
  const n = 1024,
    geo = new TorusKnotGeometry(1, 0.34, 1800, 144, p, q);
  geo.rotateZ(0.52);
  geo.rotateX(-0.36);
  geo.center();
  const a = geo.attributes.position,
    index = geo.index.array,
    uv = geo.attributes.uv;
  const depth = new Float32Array(n * n).fill(-9),
    u = new Float32Array(n * n);
  const img = Buffer.alloc(n * n * 4);
  for (let i = 0; i < index.length; i += 3) {
    const t = [index[i], index[i + 1], index[i + 2]];
    const [x, y, z, l] = [
      (j) => (a.getX(j) * n) / 4 + n / 2,
      (j) => n / 2 - (a.getY(j) * n) / 4,
      (j) => a.getZ(j),
      (j) => uv.getX(j),
    ].map((f) => t.map(f));
    const dx = x[1] - x[0],
      dy = y[1] - y[0],
      ex = x[2] - x[0],
      ey = y[2] - y[0],
      det = dx * ey - ex * dy;
    if (Math.abs(det) < 1e-8) continue;
    for (let r = Math.ceil(Math.min(...y)); r <= Math.max(...y); r++)
      for (let c = Math.ceil(Math.min(...x)); c <= Math.max(...x); c++) {
        let b = ((c - x[0]) * ey - (r - y[0]) * ex) / det,
          d = ((r - y[0]) * dx - (c - x[0]) * dy) / det,
          e = 1 - b - d;
        if (Math.min(b, d, e) < -1e-6) continue;
        let v = b * z[1] + d * z[2] + e * z[0],
          id = r * n + c;
        if (v > depth[id]) {
          depth[id] = v;
          u[id] = b * l[1] + d * l[2] + e * l[0];
        }
      }
  }
  for (let j = 0; j < n * n; j++) {
    const z = depth[j];
    if (z <= -9) continue;
    let x = ((depth[j - 1] - depth[j + 1]) * n) / 8,
      y = ((depth[j + n] - depth[j - n]) * n) / 8,
      r = Math.hypot(x, y, 1);
    x /= r;
    y /= r;
    const f =
      0.5 + 0.5 * Math.cos(2 * Math.PI * u[j] * (mode === 1 ? 240 : 182));
    const s = x * 0.67 + y * 0.86 + 0.28 * Math.sin(37 * u[j]),
      glow = Math.exp(-35 * (s - 0.45) ** 2);
    const m =
      (0.11 +
        0.68 * glow +
        0.48 * Math.exp(-120 * (s + 0.73) ** 2) +
        0.32 * (1 - 1 / r) +
        0.12 * y) *
        (0.32 + 0.68 * f ** 0.38) +
      0.22 * f ** 7;
    const blue = Math.exp(-18 * (s + 0.23) ** 2) * (0.45 + 0.55 * f);
    const shade = Math.min(1, 0.77 + 0.35 * z);
    for (let k = 0; k < 3; k++)
      img[j * 4 + k] = Math.min(
        255,
        Math.max(0, shade * (m * [235, 242, 255][k] + blue * [10, 54, 210][k])),
      );
    img[j * 4 + 3] = 255;
  }
  await sharp(img, { raw: { width: n, height: n, channels: 4 } })
    .webp({ quality: 91 })
    .toFile("public/form" + mode + ".webp");
}
const art = await sharp("public/form0.webp").resize(650).png().toBuffer();
const svg = Buffer.from(
  '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#0a0a0a"/><g fill="#f5f5f0" font-family="Arial" font-weight="bold" font-size="92"><text x="60" y="280">Vivek Kumar</text><text x="60" y="378">Yadav<tspan fill="#4263eb">.</tspan></text><text x="64" y="458" font-size="28">Software engineering / AI</text></g></svg>',
);
await sharp(svg)
  .composite([
    { input: await sharp(art).resize(585).toBuffer(), left: 609, top: 19 },
  ])
  .png()
  .toFile("public/cover.png");
