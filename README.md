# VeloSign

VeloSign 是修改過的 [Documenso](https://github.com/documenso/documenso) **v2.23.1**，依 GNU AGPL v3 公開原始碼。
**這不是 Documenso 官方產品。**

*VeloSign is a modified version of Documenso v2.23.1, published under the GNU AGPL v3. It is not an official Documenso product and is not endorsed by Documenso.*

## 上游版本

- 標籤：[v2.23.1](https://github.com/documenso/documenso/tree/v2.23.1)
- commit：[`24f5841736c0687df0be7932a356e727812e734a`](https://github.com/documenso/documenso/commit/24f5841736c0687df0be7932a356e727812e734a)
- 官方映像：`documenso/documenso@sha256:0a3221a7075fd88f029bfb132c1bf863f70cc8b2c2302535b983b6b47eca52c2`

## 修改內容

| 日期 | 修改 |
|---|---|
| 2026-12-22 | 簡體中文介面轉為台灣繁體中文（OpenCC s2twp＋人工詞表），補譯 `data/supp.tsv` |
| 2026-12-22 | 日期格式的 `zh` 語系改用 `zh-TW`；英文介面語言選單標示 Chinese (Traditional) |
| 2026-12-22 | PDF 完成證書與稽核紀錄的字型加上中文字型 |
| 2026-12-22 | 頁首標誌、內建 PNG、頁面標題改為 VeloSign |
| 2026-12-23 | 登入等公開頁與簽署頁加上「原始碼（AGPLv3）」連結（zhtw9，建置參數開啟） |
| 2026-12-23 | 連結預覽標頭與圖片、分享頁、webmanifest 改為 VeloSign；簽署完成頁移除分享按鈕（zhtw9） |
| 2026-12-23 | 郵件圖片替代文字與郵件文字改為 VeloSign，移除頁尾「由 Documenso 傳送」與上游公司地址（zhtw9） |

## 從官方版本重建

需要 Docker。

```sh
# zhtw8
docker build -t velosign:2.23.1-zhtw8 .
scripts/verify.sh velosign:2.23.1-zhtw8      # 比對 76 個檔案的 SHA-256

# zhtw9（原始碼連結與白牌修正）
docker build --build-arg SOURCE_URL=https://github.com/cph0512/velosign -t velosign:2.23.1-zhtw9 .
```

2026-12-23 在 linux/arm64 驗證：zhtw8 76 個檔案全部相符；zhtw9 的內容修改之外，有 66 個前端檔換成新檔名（避開瀏覽器與 CDN 的長期快取），引用同步更新；完整差異清單在 `docs/zhtw9-files.txt`。
linux/amd64 已驗證 76/76（由 Coder R 在 m4pro 模擬建置驗證，不是實體 x86 主機）。

建置結果是在官方映像上修改編譯後的 JavaScript。便於修改的原始形式是「上游 v2.23.1 原始碼」加上本專案的 `scripts/` 與 `data/`。

## 目錄

| 路徑 | 說明 |
|---|---|
| `Dockerfile` | 由官方映像重建 |
| `scripts/convert_zh.py`、`data/supp.tsv` | 繁體中文轉換與補譯 |
| `scripts/patch_pre.sh` | 翻譯、日期語系、語言名稱、PDF 字型 |
| `scripts/replace-zhtw8.mjs` | 標誌與頁面標題 |
| `scripts/add-source-link.mjs` | 原始碼連結、換新檔名 |
| `scripts/brand-public.mjs` | 連結預覽、分享、簽署完成頁與郵件的品牌文字 |
| `overlay/` | 線上版本覆蓋到官方映像的檔案（75 個） |
| `SHA256SUMS.zhtw8` | 線上版本 76 個檔案的雜湊 |
| `brand/` | 品牌圖與換圖步驟 |
| `docs/deploy-zhtw9.md` | zhtw9 套用步驟 |

### 沒有收錄的檔案

線上版本覆蓋 76 個檔案，其中 `server-build-BSwRh0R9.js` 是把整個伺服器打包在一起的檔案，內含上游 `packages/ee`（Documenso 商業授權）的程式碼，所以不放進本專案。
重建時它直接取自官方映像，再由上面的腳本修改。

## 授權

GNU AGPL v3，見 [LICENSE](LICENSE) 與 [NOTICE](NOTICE)。
