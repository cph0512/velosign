#!/bin/sh
# 在官方 v2.23.1 的建置輸出上做 zhtw1～zhtw7 的修改。用法：patch_pre.sh <build 目錄>
set -eu
B=$1
S=$(cd "$(dirname "$0")" && pwd)

# 1. 繁體中文翻譯：官方簡體中文 → OpenCC s2twp ＋人工詞表 ＋ data/supp.tsv 補譯
for f in client/assets/web-DgkYHxZ7.js server/assets/web-v0v0jEW3.js server/hono/packages/lib/translations/zh/web.mjs; do
  python3 "$S/convert_zh.py" "$B/$f" "$B/$f"
done

# 2. 日期格式：luxon 的 zh 語系改用 zh-TW
python3 - "$B/client/assets/luxon-CvbW_0zk.js" <<'PY'
import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
a = "const a=e||p.defaultLocale,"
b = 'const a=(e||p.defaultLocale)==="zh"?"zh-TW":e||p.defaultLocale,'
assert s.count(a) == 1, "luxon pattern not found exactly once"
open(p, "w", encoding="utf-8").write(s.replace(a, b))
PY

# 3. 英文介面的語言選單 "Chinese" 標成 "Chinese (Traditional)"
for f in client/assets/web-DUfc3G_i.js server/assets/web-DYWW7fQf.js server/hono/packages/lib/translations/en/web.mjs; do
  sed -i 's/\(h1IXFK[^[]*\[[^C]*\)Chinese/\1Chinese (Traditional)/' "$B/$f"
  grep -q 'Chinese (Traditional)' "$B/$f"
done

# 4. PDF 證書與稽核紀錄加上中文字型
for f in hono/packages/lib/server-only/pdf/render-audit-logs.js hono/packages/lib/server-only/pdf/render-certificate.js assets/seal-document.handler-Ce0-ZZ1m.js assets/server-build-BSwRh0R9.js; do
  sed -i "s/fontFamily: 'Inter'/fontFamily: 'Inter, Noto Sans Chinese'/g; s/?? 'Inter'/?? 'Inter, Noto Sans Chinese'/g" "$B/server/$f"
done
