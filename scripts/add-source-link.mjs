#!/usr/bin/env node
// zhtw9：在登入等公開頁與簽署頁的法律連結列加上「原始碼（AGPLv3）」連結。
// 只有建置時給了 SOURCE_URL 才動作；不給就維持 zhtw8。
import fs from "node:fs";
import path from "node:path";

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
