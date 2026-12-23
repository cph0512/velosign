#!/usr/bin/env node
// zhtw9：在登入等公開頁與簽署頁的法律連結列加上「原始碼（AGPLv3）」連結，並做 brand-public.mjs 的白牌修正。
// 只有建置時給了 SOURCE_URL 才動作；不給就維持 zhtw8。
// 正式站的 /assets 快取一年並標 immutable，所以被改的檔案和所有直接、間接引用它的檔案都要換新檔名。
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { brand } from "./brand-public.mjs";

const url = process.env.SOURCE_URL || "";
if (!url) {
  console.log("SOURCE_URL empty: skip");
  process.exit(0);
}
if (!/^https:\/\/[A-Za-z0-9./_-]+$/.test(url)) throw new Error("SOURCE_URL must be a plain https URL");
const ROOT = process.env.BUILD_ROOT || "/app/apps/remix/build";
// message 給陣列（lingui 的已編譯格式），避免瀏覽器出現 Uncompiled message 警告
const link = `{label:{id:"velosign.source",message:["原始碼（AGPLv3）"]},href:${JSON.stringify(url)}}`;

function patch(file, re, replacement) {
  const src = fs.readFileSync(file, "utf8");
  const hits = src.match(new RegExp(re.source, "g")) || [];
  if (hits.length !== 1) throw new Error(`${path.basename(file)}: expected 1 match, got ${hits.length}`);
  fs.writeFileSync(file, src.replace(re, replacement));
  console.log(`patched ${path.relative(ROOT, file)}`);
}

const one = (dir, pattern) => {
  const found = fs.readdirSync(path.join(ROOT, dir)).filter((n) => pattern.test(n));
  if (found.length !== 1) throw new Error(`${dir}: expected 1 file for ${pattern}, got ${found.length}`);
  return path.join(ROOT, dir, found[0]);
};

// 瀏覽器端
patch(one("client/assets", /^public-legal-links-.*\.js$/), /:null\]\.filter\(/, `:null,${link}].filter(`);
// 伺服器端（SSR 必須和瀏覽器端一致）
patch(
  one("server/assets", /^server-build-.*\.js$/),
  /(const getPublicLegalLinks = \(\) => \{[\s\S]{0,900}?\} : null)\];/,
  `$1, ${link}];`,
);

// 白牌修正（圖片放在本腳本旁的 assets/）
const assets = process.env.ASSETS_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), "assets");
const branded = brand(ROOT, assets);

// 換新檔名。以下只處理檔名引用，不改其他內容。
const walk = (dir) =>
  fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) return walk(rel);
    return /\.(js|mjs|json|css|html)$/.test(e.name) ? [rel] : [];
  });
const texts = new Map([...walk("client"), ...walk("server")].map((f) => [f, fs.readFileSync(path.join(ROOT, f), "utf8")]));
const stem = (file) => path.basename(file).replace(/\.js$/, "");

const edited = [path.relative(ROOT, one("client/assets", /^public-legal-links-.*\.js$/)), ...branded].sort();
const changed = new Set(edited);
for (let size = 0; size !== changed.size; ) {
  size = changed.size;
  const stems = [...changed].map(stem);
  for (const [file, src] of texts) {
    if (file.startsWith("client/") && stems.some((s) => src.includes(s))) changed.add(file);
  }
}

// 新雜湊由「所有直接改過的檔案＋該檔內容」決定：同樣的輸入得到同樣的檔名，改動或上游一變就換名。
const seed = edited.map((file) => texts.get(file)).join("\0");
const renames = [...changed].sort().map((file) => {
  const m = path.basename(file).match(/^(.*-)([A-Za-z0-9_-]{8})\.js$/);
  if (!m || !file.startsWith("client/assets/")) throw new Error(`cannot rename ${file}`);
  const hash = crypto.createHash("sha256").update(seed).update("\0").update(file).update("\0").update(texts.get(file)).digest("hex").slice(0, 8);
  // （雜湊也含原檔名：有些語系檔內容完全相同，不含檔名會改成同一個名字、互相覆蓋）
  // manifest 的雜湊同時是它的版本號，要一起換
  const isManifest = m[1] === "manifest-";
  return { file, next: `client/assets/${m[1]}${hash}.js`, from: isManifest ? m[2] : stem(file), to: isManifest ? hash : `${m[1]}${hash}` };
});

for (const [file, src] of texts) {
  const out = renames.reduce((acc, r) => acc.replaceAll(r.from, r.to), src);
  if (out === src) continue;
  fs.writeFileSync(path.join(ROOT, file), out);
  texts.set(file, out);
  console.log(`updated references in ${file}`);
}
if (new Set(renames.map((r) => r.next)).size !== renames.length) throw new Error("two files renamed to the same name");
for (const r of renames) {
  fs.renameSync(path.join(ROOT, r.file), path.join(ROOT, r.next));
  console.log(`renamed ${r.file} -> ${path.basename(r.next)}`);
}

const stale = [...texts].filter(([, src]) => renames.some((r) => src.includes(r.from))).map(([file]) => file);
if (stale.length) throw new Error(`old file names still referenced: ${stale.join(", ")}`);
// 換名對照表留在映像裡，部署時可以直接讀出來核對
fs.writeFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "renames.tsv"),
  renames.map((r) => `${r.file}\t${r.next}\n`).join(""),
);
console.log(`renamed ${renames.length} files, 0 references to old names`);
