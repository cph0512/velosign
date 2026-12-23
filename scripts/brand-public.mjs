// zhtw9 白牌修正：連結預覽、分享、簽署完成頁、郵件裡還露出的上游品牌。
// 由 add-source-link.mjs 呼叫（只有帶 SOURCE_URL 時），回傳改過內容的瀏覽器端檔案，讓它們換新檔名。
// 授權聲明（LICENSE、NOTICE、原始碼連結、著作權列）不在這裡改。
import fs from "node:fs";
import path from "node:path";

const DESC = "VeloSign 電子簽署服務｜Electronic document signing";

// 只出現在郵件裡的翻譯字串（瀏覽器端用不到，改了不會造成前後端不一致）
const EMAIL_IDS = [
  "6L/ct9", "7dNG0w", "AJn4Lp", "BqcTIZ", "GqJ3LM", "Op9d1U", "PXkRmr", "QABzUh", "S6+cWk", "V9OaQz",
  "WYvXLv", "X3nSKn", "Z1ZGh6", "e3jCYJ", "eY6+MB", "iKu+zI", "iefRzN", "pz9XDv", "sUVMWT", "wodouR",
];

// 電子簽名聲明頁裡提到服務名稱的兩條字串
const DISCLOSURE_IDS = ["ZlwagS", "DDlg06"];

export function brand(ROOT, ASSETS) {
  const clientChanged = new Set();
  const abs = (rel) => path.join(ROOT, rel);
  const one = (dir, pattern) => {
    const found = fs.readdirSync(abs(dir)).filter((n) => pattern.test(n));
    if (found.length !== 1) throw new Error(`${dir}: expected 1 file for ${pattern}, got ${found.length}`);
    return `${dir}/${found[0]}`;
  };

  // 在 rel 的 [from, to) 區段內做取代；每一條都要剛好命中指定次數
  function edit(rel, rules, from, to) {
    const src = fs.readFileSync(abs(rel), "utf8");
    const start = from ? src.indexOf(from) : 0;
    const end = to ? src.indexOf(to, start) : src.length;
    if (start < 0 || end < 0) throw new Error(`${rel}: section not found (${from})`);
    let part = src.slice(start, end);
    for (const [find, put, expected = 1] of rules) {
      const re =
        find instanceof RegExp
          ? new RegExp(find.source, "g")
          : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
      const hits = (part.match(re) || []).length;
      if (hits !== expected) throw new Error(`${rel}: ${find} expected ${expected}, got ${hits}`);
      part = part.replace(re, () => put);
    }
    fs.writeFileSync(abs(rel), src.slice(0, start) + part + src.slice(end));
    if (rel.startsWith("client/")) clientChanged.add(rel);
    console.log(`branded ${rel}`);
  }

  const server = one("server/assets", /^server-build-.*\.js$/);
  const TWITTER_SITE = /,\s*\{\s*name:\s*"twitter:site",\s*content:\s*"@documenso"\s*\}/;

  // 1. 全站標頭（description、og、twitter）
  const appMeta = [
    [/"Join Documenso, the open signing infrastructure[^"]*"/, JSON.stringify(DESC)],
    [/"Documenso, open source, DocuSign alternative[^"]*"/, JSON.stringify("VeloSign, electronic signature, document signing, 電子簽署")],
    [/"Documenso, Inc\."/, '"VeloSign"'],
    ['"Documenso - The Open Source DocuSign Alternative"', '"VeloSign"'],
    [TWITTER_SITE, ""],
    ["/opengraph-image.jpg", "/velosign-og.jpg", 2],
  ];
  edit(server, appMeta, "const appMetaTags = ", "const ZFolderSortSchema");
  edit(one("client/assets", /^meta-.*\.js$/), appMeta);

  // 2. 分享頁 /share/<代碼> 的預覽
  const shareMeta = (slug) => [
    ['"I just signed a document in style with Documenso!"', JSON.stringify(DESC)],
    ['"Documenso - Join the open source signing revolution"', '"VeloSign"'],
    ['"I just signed with Documenso!"', JSON.stringify(DESC), 2],
    [`/share/\${${slug}}/opengraph`, `/share/\${${slug}}/opengraph?v=vs`, 2],
    [TWITTER_SITE, ""],
  ];
  edit(server, shareMeta("slug"), "function meta$8(", "const loader$u = ");
  edit(one("client/assets", /^share\._slug-.*\.js$/), shareMeta("i"));
  edit(server, [['redirect("https://documenso.com")', 'redirect("/")']]);

  // 3. 簽署完成頁拿掉分享按鈕；其他地方的分享視窗文字改成 VeloSign
  edit(server, [
    [/\/\* @__PURE__ \*\/ jsx\(DocumentShareButton, \{\s*documentId: document2\.id,\s*token: recipient\.token,\s*className: "w-full max-w-none md:flex-1"\s*\}\),\s*/, ""],
  ]);
  // client/assets 有兩個 complete-*.js，取有引用分享按鈕的那一個
  const completePages = fs
    .readdirSync(abs("client/assets"))
    .filter((n) => /^complete-.*\.js$/.test(n) && fs.readFileSync(abs(`client/assets/${n}`), "utf8").includes("document-share-button-"));
  if (completePages.length !== 1) throw new Error(`expected 1 completion page, got ${completePages.length}`);
  edit(`client/assets/${completePages[0]}`, [
    [/[A-Za-z_$]+\.jsx\([A-Za-z_$]+,\{documentId:[A-Za-z_$]+\.id,token:[A-Za-z_$]+\.token,className:"w-full max-w-none md:flex-1"\}\),/, ""],
  ]);
  edit(server, [
    ["with @documenso. Check it out!", "with VeloSign. Check it out!"],
    ['children: "@documenso"', 'children: "VeloSign"'],
  ]);
  edit(one("client/assets", /^document-share-button-.*\.js$/), [
    ["with @documenso. Check it out!", "with VeloSign. Check it out!"],
    ['children:"@documenso"', 'children:"VeloSign"'],
  ]);
  // 未登入者看「已取消文件」的簽署頁：拿掉「Check out Documenso」宣傳句與官網連結（V1、V2 兩處）
  edit(server, [
    [/: \/\* @__PURE__ \*\/ jsx\("p", \{\s*className: "mt-36 text-muted-foreground\/60 text-sm",\s*children: \/\* @__PURE__ \*\/ jsx\(Trans, \{\s*\.\.\.\/\*i18n\*\/\s*\{\s*id: "SoyL72",\s*components: \{\s*0: \/\* @__PURE__ \*\/ jsx\(Link, \{\s*to: "https:\/\/documenso\.com",\s*className: "[^"]*"\s*\}\)\s*\}\s*\}\s*\}\)\s*\}\)/, ": null", 2],
  ]);
  const cancelledPages = fs
    .readdirSync(abs("client/assets"))
    .filter((n) => n.endsWith(".js") && fs.readFileSync(abs(`client/assets/${n}`), "utf8").includes('id:"SoyL72"'));
  if (cancelledPages.length !== 1) throw new Error(`expected 1 cancelled signing page, got ${cancelledPages.length}`);
  edit(`client/assets/${cancelledPages[0]}`, [
    [/:[A-Za-z_$]+\.jsx\("p",\{className:"mt-36 text-muted-foreground\/60 text-sm",children:[A-Za-z_$]+\.jsx\([A-Za-z_$]+,\{id:"SoyL72",components:\{0:[A-Za-z_$]+\.jsx\([A-Za-z_$]+,\{to:"https:\/\/documenso\.com",className:"[^"]*"\}\)\}\}\)\}\)/, ":null", 2],
  ]);
  // 嵌入式拒簽／完成卡片沒有姓名時的預設字
  edit(server, [['name || "Documenso"', 'name || "VeloSign"']]);
  edit(one("client/assets", /^embed-document-rejected-.*\.js$/), [['||"Documenso"', '||"VeloSign"']]);

  // 4. 圖片與 webmanifest：換新檔名，舊網址也放同一份，避免舊圖留著
  for (const [asset, names] of [
    ["velosign-og.jpg", ["client/velosign-og.jpg", "client/opengraph-image.jpg"]],
    ["velosign-share-frame.png", ["client/static/velosign-share-frame.png", "client/static/og-share-frame2.png"]],
  ]) {
    for (const name of names) fs.copyFileSync(path.join(ASSETS, asset), abs(name));
  }
  edit(server, [["/static/og-share-frame2.png", "/static/velosign-share-frame.png"]]);
  // 網站圖示：頁面與 webmanifest 指到新檔名（舊圖被快取 4 小時），舊網址也放同一份新圖。
  // 新檔名保留 apple-、favicon 開頭，伺服器才會照舊把它們當靜態檔。
  const icons = [
    ["apple-touch-icon.png", "apple-touch-icon-velosign.png"],
    ["favicon.ico", "favicon-velosign.ico"],
    ["favicon-16x16.png", "favicon-velosign-16x16.png"],
    ["favicon-32x32.png", "favicon-velosign-32x32.png"],
    ["android-chrome-192x192.png", "android-chrome-velosign-192x192.png"],
    ["android-chrome-512x512.png", "android-chrome-velosign-512x512.png"],
  ];
  for (const [old, next] of icons) {
    for (const name of [old, next]) fs.copyFileSync(path.join(ASSETS, "icons", old), abs(`client/${name}`));
  }
  const linked = icons.filter(([old]) => /^(apple|favicon-)/.test(old)).map(([old, next]) => [`/${old}`, `/${next}`]);
  edit(server, linked);
  edit(one("client/assets", /^root-.*\.js$/), linked);
  edit(
    "client/site.webmanifest",
    icons.filter(([old]) => old.startsWith("android")).map(([old, next]) => [`./${old}`, `./${next}`]),
  );
  edit("client/site.webmanifest", [['"Documenso"', '"VeloSign"', 2]]);
  fs.copyFileSync(abs("client/site.webmanifest"), abs("client/velosign.webmanifest"));
  edit(server, [["/site.webmanifest", "/velosign.webmanifest"]]);
  edit(one("client/assets", /^root-.*\.js$/), [["/site.webmanifest", "/velosign.webmanifest"]]);
  clientChanged.delete("client/site.webmanifest");

  // 5. 郵件範本：圖片替代文字、頁尾的「由 Documenso 傳送」與上游公司地址
  const hono = "server/hono/packages/email/template-components";
  for (const rel of [`${hono}/template-document-image.js`, one("server/assets", /^template-document-image-.*\.js$/)]) {
    edit(rel, [['alt: "Documenso"', 'alt: "VeloSign"']]);
  }
  for (const rel of [`${hono}/template-footer.js`, one("server/assets", /^render-email-with-i18n-.*\.js$/)]) {
    edit(rel, [
      ["isDocument && !branding.brandingHidePoweredBy && ", "false && "],
      [/!branding\.brandingEnabled && (?=\/\*\s*[#@]__PURE__\s*\*\/\s*jsxs\(Text)/, "false && "],
    ]);
  }

  // 6. 郵件用的翻譯字串（只改伺服器端語系檔）
  const catalogs = [
    ...fs.readdirSync(abs("server/assets")).filter((n) => /^web-.*\.js$/.test(n)).map((n) => `server/assets/${n}`),
    ...fs.readdirSync(abs("server/hono/packages/lib/translations")).map((l) => `server/hono/packages/lib/translations/${l}/web.mjs`),
  ].filter((rel) => fs.existsSync(abs(rel)));
  const seen = new Set();
  let total = 0;
  for (const rel of catalogs) {
    let src = fs.readFileSync(abs(rel), "utf8");
    let count = 0;
    for (const id of EMAIL_IDS) {
      const key = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // 兩種格式：JSON.parse(`{"id":[…]}`) 與 JSON.parse("{\"id\":[…]}")
      const re = new RegExp(`(\\\\?"${key}\\\\?":)(\\[.*?\\])(?=,\\\\?"[^"\\\\]+\\\\?":|\\})`);
      src = src.replace(re, (_, head, value) => {
        seen.add(id);
        count += value.split("Documenso").length - 1;
        return head + value.replaceAll("Documenso", "VeloSign");
      });
    }
    if (count) fs.writeFileSync(abs(rel), src);
    total += count;
  }
  const missing = EMAIL_IDS.filter((id) => !seen.has(id));
  if (missing.length) throw new Error(`email catalog ids not found: ${missing.join(", ")}`);
  console.log(`branded ${total} email strings in ${catalogs.length} catalogs`);

  // 7. 電子簽名聲明頁（/articles/signature-disclosure）：只換服務名稱。
  // 伺服器端和瀏覽器端語系檔一起改，改到的瀏覽器端語系檔要換新檔名。
  const clientCatalogs = fs
    .readdirSync(abs("client/assets"))
    .filter((n) => /^web-.*\.js$/.test(n))
    .map((n) => `client/assets/${n}`);
  if (clientCatalogs.length === 0) throw new Error("no client catalogs found");
  let disclosure = 0;
  for (const rel of [...catalogs, ...clientCatalogs]) {
    let src = fs.readFileSync(abs(rel), "utf8");
    for (const id of DISCLOSURE_IDS) {
      const re = new RegExp(`(\\\\?"${id}\\\\?":)(\\[.*?\\])(?=,\\\\?"[^"\\\\]+\\\\?":|\\})`);
      const found = src.match(re);
      if (!found || !found[2].includes("Documenso")) throw new Error(`${rel}: disclosure string ${id} not found`);
      src = src.replace(re, (_, head, value) => head + value.replaceAll("Documenso", "VeloSign"));
      disclosure += 1;
    }
    fs.writeFileSync(abs(rel), src);
    if (rel.startsWith("client/")) clientChanged.add(rel);
  }
  console.log(`branded ${disclosure} disclosure strings in ${catalogs.length + clientCatalogs.length} catalogs`);

  return clientChanged;
}
