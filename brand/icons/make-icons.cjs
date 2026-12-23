// 產生 VeloSign 網站圖示（深藍底白色 V，配色同 velosign-og.jpg）。
// 在官方映像裡執行：docker run --rm --network none -v "$PWD/brand/icons:/out" --entrypoint node <映像> /out/make-icons.cjs
const fs = require("node:fs");
const sharp = require("/app/node_modules/sharp");

// 64x64 畫布上的 V；筆畫刻意加粗，縮到 16x16 仍看得清楚
const svg = (size, radius) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">` +
      `<rect width="64" height="64" rx="${radius}" fill="#0A2540"/>` +
      `<path d="M8 12H23L32 37L41 12H56L40 53H24Z" fill="#ffffff"/></svg>`,
  );
const png = (size, radius = 12) => sharp(svg(size, radius)).png().toBuffer();

// ico：檔頭＋目錄＋內嵌 PNG
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(([size, data], i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map(([, data]) => data)]);
}

(async () => {
  const out = async (name, data) => fs.writeFileSync(`/out/${name}`, await data);
  await out("favicon-16x16.png", png(16));
  await out("favicon-32x32.png", png(32));
  // iOS、Android 會自己裁圓角，給滿版方形
  await out("apple-touch-icon.png", png(180, 0));
  await out("android-chrome-192x192.png", png(192, 0));
  await out("android-chrome-512x512.png", png(512, 0));
  await out("favicon.ico", ico(await Promise.all([16, 32, 48].map(async (s) => [s, await png(s)]))));
})();
