// Layered relief print. Each ridge is projected down the slope in a series of cross sections.
import sharp from "sharp";
const W = 2560,
  H = 1440,
  K = W / 1600,
  buf = Buffer.alloc(W * H * 4);
let seed = 57111;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const field = Array.from({ length: 65536 }, () => rand() - 0.5);
const mix = (a, b, k) => a + (b - a) * k,
  limit = (x) => Math.max(0, Math.min(1, x));
function noise(x, y = 0) {
  const i = Math.floor(x),
    j = Math.floor(y),
    f = x - i,
    g = y - j;
  const k = i + 379 * j;
  return mix(
    mix(field[k & 65535], field[(k + 1) & 65535], f),
    mix(field[(k + 379) & 65535], field[(k + 380) & 65535], f),
    g,
  );
}
function fb(x, y, n = 6) {
  let v = 0,
    a = 1;
  while (n--) {
    v += a * noise(x, y);
    x = x * 2.11 + 55;
    y = y * 2.07 + 21;
    a *= 0.53;
  }
  return v;
}
const rgb = (c) => c.match(/../g).map((h) => parseInt(h, 16));
const tint = (a, b, f) => a.map((v, i) => mix(v, b[i], limit(f)));
function paint(x, y, c) {
  if (y < 0 || y >= H || x < 0 || x >= W) return;
  const p = (y * W + x) * 4;
  buf[p] = c[0];
  buf[p + 1] = c[1];
  buf[p + 2] = c[2];
  buf[p + 3] = 255;
}
function ridge(points, palette, rough, idx) {
  const colors = palette.map(rgb);
  let k = 1;
  const top = [],
    fine = [],
    warp = [];
  for (let i = 0; i < W; i++) {
    const x = i / K;
    if (x > points[k][0]) k++;
    const [a, b] = points[k - 1],
      [c, d] = points[k];
    top[i] = mix(b, d, (x - a) / (c - a)) + rough * fb(x / 55, idx, 7);
    fine[i] = rough * fb(x / 80, idx + 16, 7);
    warp[i] = fb(x / 150, idx + 10);
  }
  const at = (i) => top[Math.max(0, Math.min(W - 1, Math.round(i)))];
  let prev = top.map((t) => Math.round(t * K));
  const slope = top.map((_, i) => (at(i + 40) - at(i - 40)) / 65);
  for (let depth = 0; depth < 570; depth += 1.25) {
    let last = 0;
    for (let i = 0; i < W; i++) {
      if (prev[i] >= H) continue;
      const x = i / K;
      const z = depth;
      const u =
        i +
        z * (0.28 + 0.33 * Math.sin(x / 132 + idx)) +
        Math.min(z, 40) * noise(x / 42 + z / 180, z / 80) * 0.83;
      const v =
        at(u) +
        z +
        Math.min(z / 40, 1) *
          (46 * fb(x / 37 + z / 135, idx + z / 128, 6) + fine[i] * 0.65);
      const end = Math.round(v * K),
        local = (v - last) * K;
      last = v;
      if (end < prev[i]) continue;
      const face =
        fb(x / 35 + z / 120, z / 98, 5) * 1.7 +
        (at(u + 8) - at(u - 8)) * 0.08 +
        0.4 * slope[i] +
        0.4 * local +
        warp[i] * 0.85;
      const shade = face < -0.32 ? 0 : face < 0.35 ? 1 : face < 1.25 ? 2 : 3;
      const snow =
        v <
          435 +
            warp[i] * 110 +
            face * 12 +
            fb(x / 15 + z / 40, z / 39) * 72 +
            noise(x / 9, z / 19) * 24 && idx === 2;
      let color = colors[shade + (snow ? 4 : 0)];
      if (idx === 2) color = tint(color, colors[2], (v - 410) / 420);
      for (let j = prev[i]; j <= end && j < H; j++) paint(i, j, color);
      prev[i] = end + 1;
    }
  }
}
ridge(
  [
    [0, 707],
    [250, 743],
    [430, 706],
    [600, 676],
    [768, 514],
    [804, 535],
    [920, 422],
    [978, 454],
    [1120, 366],
    [1340, 489],
    [1485, 366],
    [1600, 390],
  ],
  ["ffe4c3", "fbd4b7", "d6c3b5", "e4c9b4"],
  22,
  0,
);
ridge(
  [
    [0, 750],
    [550, 756],
    [684, 650],
    [805, 583],
    [893, 507],
    [922, 517],
    [1011, 446],
    [1132, 463],
    [1440, 401],
    [1546, 314],
    [1600, 364],
  ],
  ["f7dfc7", "d4cace", "b7bcca", "9daebe"],
  29,
  1,
);
ridge(
  [
    [0, 870],
    [480, 810],
    [700, 689],
    [824, 603],
    [916, 512],
    [975, 472],
    [1037, 378],
    [1071, 392],
    [1103, 345],
    [1147, 308],
    [1196, 218],
    [1225, 268],
    [1240, 284],
    [1290, 369],
    [1332, 392],
    [1354, 425],
    [1410, 377],
    [1457, 455],
    [1502, 436],
    [1600, 501],
  ],
  [
    "dbb8a0",
    "b0b7ba",
    "65869c",
    "375b78",
    "fff9e5",
    "ffebcd",
    "bcd0db",
    "7599b5",
  ],
  28,
  2,
);
ridge(
  [
    [0, 810],
    [430, 846],
    [661, 763],
    [846, 650],
    [923, 639],
    [1033, 567],
    [1120, 597],
    [1241, 526],
    [1301, 539],
    [1480, 435],
    [1524, 474],
    [1600, 434],
  ],
  ["98adb0", "7f9ea9", "648b9c", "587f93"],
  18,
  3,
);
function forest(points, c, tree, idx) {
  let k = 1;
  const color = rgb(c);
  for (let i = 0; i < W; i++) {
    const x = i / K;
    if (x > points[k][0]) k++;
    const [a, b] = points[k - 1],
      [u, v] = points[k];
    const y = Math.round(
      (mix(b, v, (x - a) / (u - a)) + fb(x / 80, idx) * 15) * K,
    );
    for (let j = y; j < H; j++) paint(i, j, color);
    if (rand() > 0.27) continue;
    const h =
      tree * K * (0.16 + rand() ** 3) * (idx === 3 && x < 900 ? 0.42 : 1);
    for (let r = 0; r < h; r++) {
      const w = Math.floor(
        h *
          (0.006 + 0.14 * (r / h) ** 0.9) *
          (0.32 + 0.6 * rand() + 0.25 * Math.sin((r * 38) / h)),
      );
      for (let dx = -w; dx <= w; dx++)
        paint(i + dx, Math.round(y - h + r + Math.abs(dx) * 0.6), color);
    }
  }
}
forest(
  [
    [0, 728],
    [206, 800],
    [446, 828],
    [695, 739],
    [830, 732],
    [911, 685],
    [991, 685],
    [1160, 600],
    [1280, 629],
    [1421, 547],
    [1600, 457],
  ],
  "497786",
  13,
  5,
);
forest(
  [
    [0, 735],
    [182, 805],
    [503, 856],
    [695, 805],
    [810, 787],
    [1000, 739],
    [1285, 667],
    [1390, 591],
    [1515, 541],
    [1600, 497],
  ],
  "2e606c",
  25,
  8,
);
forest(
  [
    [0, 792],
    [198, 823],
    [411, 863],
    [730, 819],
    [991, 781],
    [1344, 704],
    [1452, 629],
    [1600, 582],
  ],
  "194653",
  48,
  1,
);
forest(
  [
    [0, 782],
    [240, 819],
    [566, 823],
    [890, 821],
    [1063, 828],
    [1342, 784],
    [1472, 730],
    [1600, 679],
  ],
  "103442",
  101,
  3,
);
for (let i = 0; i < buf.length; i += 4)
  if (buf[i + 3]) {
    let grain = (rand() - 0.5) * 12;
    for (let j = 0; j < 3; j++)
      buf[i + j] = Math.min(255, Math.max(0, buf[i + j] + grain));
  }
await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
  .webp({ quality: 91 })
  .toFile("public/himalaya.webp");
