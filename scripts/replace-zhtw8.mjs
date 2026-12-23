#!/usr/bin/env node
// Patch a Documenso remix build: header logos and page titles only.
// Finds files by content so a rebuilt zhtw7 base can be patched again.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = process.env.BUILD_ROOT || "/app/apps/remix/build";
const WORD = "M529.4 276h-82.5V43.3H530";
const ICON = "M35.53 12.152";
const hits = [];

function fail(msg) {
  console.error("REPLACE FAIL:", msg);
  process.exit(1);
}

function read(p) {
  return fs.readFileSync(p, "utf8");
}

function write(p, s) {
  fs.writeFileSync(p, s);
}

function count(hay, needle) {
  if (!needle) return 0;
  let n = 0;
  let i = 0;
  while (true) {
    const j = hay.indexOf(needle, i);
    if (j < 0) return n;
    n += 1;
    i = j + needle.length;
  }
}

function walk(dir, out = [], exts = [".js", ".mjs"]) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out, exts);
    else if (ent.isFile() && exts.some((ext) => p.endsWith(ext))) out.push(p);
  }
  return out;
}

function pngSize(file) {
  const buf = fs.readFileSync(file);
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

async function writeLogoPng(sharp, file, width, height, label, fontSize) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
      font-family="FreeSans, sans-serif" font-size="${fontSize}" font-weight="700" fill="#0A2540">${label}</text>
  </svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  const meta = await sharp(buf).metadata();
  if (meta.width !== width || meta.height !== height) {
    fail(`generated png size ${meta.width}x${meta.height} != ${width}x${height}`);
  }
  fs.writeFileSync(file, buf);
}

function expectCount(label, actual, expected) {
  hits.push({ label, actual, expected });
  console.log(`HIT ${label}: ${actual} (expected ${expected})`);
  if (actual !== expected) fail(`${label} hit count ${actual} != ${expected}`);
}

function replaceOnce(label, src, from, to) {
  const n = count(src, from);
  expectCount(label, n, 1);
  return src.replace(from, to);
}

function findFiles(files, needle) {
  return files.filter((p) => read(p).includes(needle));
}

function rewriteClientWordmark(src) {
  const imp = src.match(/^import\{j as ([A-Za-z0-9_$]+)\}from"(\.\/jsx-runtime-[^"]+)";/);
  if (!imp) fail("client wordmark import not recognized");
  const exp = src.match(/export\{([A-Za-z0-9_$]+) as B\};?\s*$/);
  if (!exp) fail("client wordmark export not recognized");
  const jsx = imp[1];
  const local = exp[1];
  if (!src.includes(`${local}=({...`) && !src.includes(`const ${local}=`)) {
    fail("client wordmark local binding missing");
  }
  return (
    `import{j as ${jsx}}from"${imp[2]}";` +
    `const ${local}=({...l})=>${jsx}.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 168 32",fill:"none",role:"img","aria-label":"VeloSign",...l,children:${jsx}.jsx("text",{x:"0",y:"24",fill:"currentColor",fontFamily:"ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",fontSize:"24",fontWeight:"700",letterSpacing:"-0.3",children:"VeloSign"})});` +
    `export{${local} as B};\n`
  );
}

function rewriteClientIcon(src) {
  const imp = src.match(/^import\{j as ([A-Za-z0-9_$]+)\}from"(\.\/jsx-runtime-[^"]+)";/);
  if (!imp) fail("client icon import not recognized");
  const exp = src.match(/export\{([A-Za-z0-9_$]+) as B\};?\s*$/);
  if (!exp) fail("client icon export not recognized");
  const jsx = imp[1];
  const local = exp[1];
  return (
    `import{j as ${jsx}}from"${imp[2]}";` +
    `const ${local}=({...c})=>${jsx}.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 84 84",fill:"none",role:"img","aria-label":"VeloSign",...c,children:${jsx}.jsx("text",{x:"42",y:"56",textAnchor:"middle",fill:"currentColor",fontFamily:"ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",fontSize:"46",fontWeight:"700",children:"V"})});` +
    `export{${local} as B};\n`
  );
}

function replaceServerFn(src, name, body) {
  const startToken = `const ${name} =`;
  expectCount(`server ${name} decl`, count(src, startToken), 1);
  const start = src.indexOf(startToken);
  const close = src.indexOf("\n};", start);
  if (close < 0) fail(`server ${name} end not found`);
  const fn = src.slice(start, close + 3);
  if (name === "BrandingLogo" && !fn.includes(WORD)) fail("server BrandingLogo missing wordmark path");
  if (name === "BrandingLogoIcon" && !fn.includes(ICON)) fail("server BrandingLogoIcon missing icon path");
  if (fn.includes("const BrandingLogoIcon") && name === "BrandingLogo") {
    fail("server BrandingLogo slice ran into BrandingLogoIcon");
  }
  return src.slice(0, start) + body + src.slice(close + 3);
}

const SERVER_WORDMARK = `const BrandingLogo = ({
  ...props
}) => {
  return /* @__PURE__ */ jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 168 32", fill: "none", role: "img", "aria-label": "VeloSign", ...props, children: /* @__PURE__ */ jsx("text", { x: "0", y: "24", fill: "currentColor", fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif", fontSize: "24", fontWeight: "700", letterSpacing: "-0.3", children: "VeloSign" }) });
};`;

const SERVER_ICON = `const BrandingLogoIcon = ({
  ...props
}) => {
  return /* @__PURE__ */ jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 84 84", fill: "none", role: "img", "aria-label": "VeloSign", ...props, children: /* @__PURE__ */ jsx("text", { x: "42", y: "56", textAnchor: "middle", fill: "currentColor", fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif", fontSize: "46", fontWeight: "700", children: "V" }) });
};`;

function patchOpqm(file, src) {
  const patterns = [
    { re: /"OPQmLJ":\["([^"]*?) - Documenso"\]/g, kind: "plain" },
    { re: /\\"OPQmLJ\\":\[\\"([^"]*?) - Documenso\\"\]/g, kind: "escaped" },
  ];
  let next = src;
  let total = 0;
  for (const { re, kind } of patterns) {
    const found = [...next.matchAll(re)];
    if (found.length === 0) continue;
    if (found.length !== 1) fail(`${file} OPQmLJ ${kind} count ${found.length}`);
    total += found.length;
    next = next.replace(re, (m, prefix) =>
      kind === "plain"
        ? `"OPQmLJ":["${prefix} - VeloSign"]`
        : `\\"OPQmLJ\\":[\\"${prefix} - VeloSign\\"]`,
    );
  }
  return { next, total };
}

if (!fs.existsSync(ROOT)) fail(`build root missing: ${ROOT}`);
const files = walk(ROOT);

const wordFiles = findFiles(files, WORD);
expectCount("wordmark files", wordFiles.length, 2);
const iconFiles = findFiles(files, ICON);
expectCount("icon files", iconFiles.length, 2);

const clientWord = wordFiles.filter((p) => p.includes(`${path.sep}client${path.sep}`));
const serverWord = wordFiles.filter((p) => p.includes(`${path.sep}server${path.sep}`));
expectCount("client wordmark files", clientWord.length, 1);
expectCount("server wordmark files", serverWord.length, 1);
const clientIcon = iconFiles.filter((p) => p.includes(`${path.sep}client${path.sep}`));
const serverIcon = iconFiles.filter((p) => p.includes(`${path.sep}server${path.sep}`));
expectCount("client icon files", clientIcon.length, 1);
expectCount("server icon files", serverIcon.length, 1);
if (serverWord[0] !== serverIcon[0]) fail("server wordmark and icon are not in the same file");

expectCount("client wordmark path", count(read(clientWord[0]), WORD), 1);
expectCount("client icon path", count(read(clientIcon[0]), ICON), 1);
expectCount("server wordmark path", count(read(serverWord[0]), WORD), 1);
expectCount("server icon path", count(read(serverIcon[0]), ICON), 1);

write(clientWord[0], rewriteClientWordmark(read(clientWord[0])));
write(clientIcon[0], rewriteClientIcon(read(clientIcon[0])));

let serverSrc = read(serverWord[0]);
serverSrc = replaceServerFn(serverSrc, "BrandingLogo", SERVER_WORDMARK);
serverSrc = replaceServerFn(serverSrc, "BrandingLogoIcon", SERVER_ICON);
write(serverWord[0], serverSrc);

const metaClient = files.filter((p) => p.includes(`${path.sep}client${path.sep}`) && read(p).includes(' - Documenso`:"Documenso"'));
expectCount("client meta title files", metaClient.length, 1);
let metaSrc = read(metaClient[0]);
const metaFrom = 'title:n?`${o._(n)} - Documenso`:"Documenso"';
// The minified identifier before the template may change if the base is rebuilt.
const metaRe = /title:([A-Za-z0-9_$]+)\?`\$\{([A-Za-z0-9_$.]+)\(\1\)\} - Documenso`:"Documenso"/;
const metaMatch = metaSrc.match(metaRe);
expectCount("client meta title pattern", metaMatch ? 1 : 0, 1);
if (!metaSrc.includes("Join Documenso, the open signing infrastructure")) {
  fail("client meta description missing; refusing to edit the wrong file");
}
metaSrc = metaSrc.replace(metaRe, 'title:$1?`${$2($1)} - VeloSign`:"VeloSign"');
if (metaSrc.includes(metaFrom) || / - Documenso`:"Documenso"/.test(metaSrc)) {
  fail("client meta title still contains Documenso");
}
if (!metaSrc.includes("Join Documenso, the open signing infrastructure")) {
  fail("client meta description was changed");
}
write(metaClient[0], metaSrc);
hits.push({ label: "client meta title replaced", actual: 1, expected: 1 });
console.log("HIT client meta title replaced: 1 (expected 1)");

serverSrc = read(serverWord[0]);
const serverMetaFrom = 'title: title ? `${i18n._(title)} - Documenso` : "Documenso"';
serverSrc = replaceOnce("server meta title", serverSrc, serverMetaFrom, 'title: title ? `${i18n._(title)} - VeloSign` : "VeloSign"');
serverSrc = replaceOnce("server share title", serverSrc, 'title: "Documenso - Share"', 'title: "VeloSign - Share"');
if (!serverSrc.includes('content: "Documenso - The Open Source DocuSign Alternative"')) {
  fail("server og:title was changed or missing");
}
write(serverWord[0], serverSrc);

const shareClient = files.filter((p) => p.includes(`${path.sep}client${path.sep}`) && read(p).includes('title:"Documenso - Share"'));
expectCount("client share title files", shareClient.length, 1);
let shareSrc = read(shareClient[0]);
shareSrc = replaceOnce("client share title", shareSrc, 'title:"Documenso - Share"', 'title:"VeloSign - Share"');
write(shareClient[0], shareSrc);

let catalogFiles = 0;
let catalogHits = 0;
for (const p of files) {
  const src = read(p);
  if (!src.includes("OPQmLJ")) continue;
  const { next, total } = patchOpqm(p, src);
  if (total === 0) continue; // id reference only, not the title string
  catalogFiles += 1;
  catalogHits += total;
  write(p, next);
}
const expectedCatalogs = Number(process.env.EXPECT_OPQMLJ_FILES || "0");
if (!expectedCatalogs) fail("EXPECT_OPQMLJ_FILES is required");
expectCount("OPQmLJ title catalog files", catalogFiles, expectedCatalogs);
expectCount("OPQmLJ title strings", catalogHits, expectedCatalogs);

// Post-checks
const after = walk(ROOT);
if (findFiles(after, WORD).length !== 0) fail("wordmark path still present");
if (findFiles(after, ICON).length !== 0) fail("icon path still present");
if (findFiles(after, ' - Documenso`:"Documenso"').length !== 0) fail("client fallback title still Documenso");
if (count(read(serverWord[0]), ' - Documenso` : "Documenso"') !== 0) fail("server fallback title still Documenso");
if (findFiles(after, "Documenso - Share").length !== 0) fail("share title still Documenso");

let left = 0;
for (const p of after) {
  const src = read(p);
  if (/"OPQmLJ":\["[^"]*Documenso"\]/.test(src) || /\\"OPQmLJ\\":\[\\"[^"]*Documenso\\"\]/.test(src)) left += 1;
}
expectCount("OPQmLJ titles still Documenso", left, 0);

const wordNow = read(clientWord[0]);
const iconNow = read(clientIcon[0]);
if (!wordNow.includes('export{') || !wordNow.includes(" as B}")) fail("wordmark export lost");
if (!iconNow.includes(" as B}")) fail("icon export lost");
if (!wordNow.includes("...l")) fail("wordmark props spread lost");
if (!iconNow.includes("...c")) fail("icon props spread lost");
if (!read(serverWord[0]).includes("...props")) fail("server logo props spread lost");
if (!wordNow.includes("VeloSign") || !read(serverWord[0]).includes("VeloSign")) fail("VeloSign wordmark missing");

const pngs = walk(ROOT, [], [".png"]);
const wordPngs = pngs.filter((p) => {
  const s = pngSize(p);
  return s && s.width === 2248 && s.height === 320;
});
const iconPngs = pngs.filter((p) => p.includes("logo_icon") && pngSize(p)?.width === 320 && pngSize(p)?.height === 320);
const staticLogos = pngs.filter((p) => p.endsWith(`${path.sep}static${path.sep}logo.png`));
expectCount("wordmark png files", wordPngs.length, 1);
expectCount("icon png files", iconPngs.length, 1);
expectCount("static logo png files", staticLogos.length, 1);

const require = createRequire("/app/apps/remix/package.json");
let sharp;
try {
  sharp = require("sharp");
} catch {
  fail("sharp is required to rewrite logo png files");
}
await writeLogoPng(sharp, wordPngs[0], 2248, 320, "VeloSign", 220);
await writeLogoPng(sharp, iconPngs[0], 320, 320, "V", 210);
await writeLogoPng(sharp, staticLogos[0], 374, 55, "VeloSign", 42);

let altFiles = 0;
let altHits = 0;
for (const p of walk(ROOT)) {
  const src = read(p);
  const n = count(src, "Documenso Logo");
  if (!n) continue;
  altFiles += 1;
  altHits += n;
  write(p, src.split("Documenso Logo").join("VeloSign"));
}
expectCount("Documenso Logo alt files", altFiles, 9);
expectCount("Documenso Logo alt strings", altHits, 10);
let altLeft = 0;
for (const p of walk(ROOT)) altLeft += count(read(p), "Documenso Logo");
expectCount("Documenso Logo alt remaining", altLeft, 0);

const report = hits.map((h) => `${h.label}\t${h.actual}\t${h.expected}`).join("\n") + "\n";
const reportPath = process.env.HIT_REPORT || "/opt/velosign-zhtw8/hits.txt";
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, report);
console.log("REPLACE OK");
console.log(report);
