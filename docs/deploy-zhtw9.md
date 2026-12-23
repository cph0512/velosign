# zhtw9 套用步驟（尚未部署）

目的：依 AGPL 第 13 條，讓網站使用者能從登入頁與簽署頁取得原始碼。
套用前條件：本專案已公開（否則連結會是 404），並經審查放行。

1. 建置機（需與正式主機同架構 linux/amd64）取得本專案指定 commit，執行：

   ```sh
   docker build --build-arg SOURCE_URL=https://github.com/cph0512/velosign -t velosign/documenso:2.23.1-zhtw9 .
   ```

2. 抽出與 zhtw8 不同的檔案應只有兩個：`server/assets/server-build-BSwRh0R9.js`、`client/assets/public-legal-links-EVxETrWn.js`。
   amd64 上若有其他差異（例如 PNG），先停下回報。
3. 備份資料庫與 compose 設定。
4. 在測試埠啟動新映像，確認登入頁與一份簽署頁都看得到連結、瀏覽器主控台無錯誤。
5. 把 compose 的 app 映像改成 `velosign/documenso:2.23.1-zhtw9`，`docker compose up -d` 只重建 app。
6. 確認 `/signin` 回 200 且有連結。
7. 回退：映像改回 `velosign/documenso:2.23.1-zhtw8`，再 `up -d`。

注意：`public-legal-links-EVxETrWn.js` 檔名沒變、內容改了，看過舊版的瀏覽器可能暫時沿用快取；驗收請用無痕視窗或強制重新整理。
