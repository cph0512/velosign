# zhtw9 套用步驟（尚未部署）

目的：依 AGPL 第 13 條，讓網站使用者能從登入頁與簽署頁取得原始碼；同時修掉連結預覽、分享頁、簽署完成頁、郵件、網站圖示、電子簽名聲明頁與「文件已取消」頁裡還露出的上游品牌，並把 PDF 簽署理由改成 VeloSign。
套用前條件：本專案已公開（否則連結會是 404），並經審查放行。

**不要另開第二個 app 連正式資料庫**（包含測試埠）：app 啟動時會跑資料庫遷移，並啟動催簽、到期等排程。要先試，請接獨立的空資料庫。

第 2～7 步都在正式主機的部署目錄（`compose.yml` 所在處）、同一個 shell 執行。任何一步結果不符就停下回報。正式主機的 `docker` 指令要加 `sudo`（下面已寫入）。

1. 取得本專案指定 commit，建出映像（需與正式主機同架構 linux/amd64；在別台建置時加 `--platform linux/amd64`，再用 `docker save`／`sudo docker load` 搬到正式主機）：

   ```sh
   sudo docker build --build-arg SOURCE_URL=https://github.com/cph0512/velosign -t velosign/documenso:2.23.1-zhtw9 .
   ```

   也可以不重建，直接用 m4pro 上已建好並測過的 linux/amd64 映像 `velosign/documenso:2.23.1-zhtw9-amd64`（ID `sha256:22ab1491f3b0375477c19a7cf18fd66c6b7afd753d9c2ac7d2fc716ff9a051a5`）：在 m4pro `docker save` 這個名稱，搬到正式主機 `sudo docker load` 後執行 `sudo docker tag velosign/documenso:2.23.1-zhtw9-amd64 velosign/documenso:2.23.1-zhtw9`。

2. 確認新舊映像都在本機（缺任何一個，`up` 會改去網路上抓同名映像）：

   ```sh
   sudo docker image inspect velosign/documenso:2.23.1-zhtw8 velosign/documenso:2.23.1-zhtw9 --format '{{.RepoTags}} {{.Os}}/{{.Architecture}}'
   ```

3. 比對兩個映像的建置結果（只讀檔案，不啟動 app、不連資料庫）。`SRC` 改成本專案目錄；在別台建置時，把 `docs/zhtw9-files.txt` 一起搬過來：

   ```sh
   SRC="$HOME/velosign"
   for v in zhtw8 zhtw9; do
     sudo docker run --rm --network none --entrypoint sh velosign/documenso:2.23.1-$v \
       -c 'cd /app/apps/remix/build && find . -type f -exec sha256sum {} +' | LC_ALL=C sort -k2 > /tmp/velosign-$v.sha
   done
   for v in zhtw8 zhtw9; do LC_ALL=C sort /tmp/velosign-$v.sha > /tmp/velosign-$v.sorted; done
   { LC_ALL=C comm -23 /tmp/velosign-zhtw8.sorted /tmp/velosign-zhtw9.sorted | awk '{print "<",$2}'
     LC_ALL=C comm -13 /tmp/velosign-zhtw8.sorted /tmp/velosign-zhtw9.sorted | awk '{print ">",$2}'
   } | LC_ALL=C sort > /tmp/velosign-diff.txt
   diff /tmp/velosign-diff.txt "$SRC/docs/zhtw9-files.txt" && echo 差異清單相符
   ```

   必須印出「差異清單相符」。清單裡的差異是：

   - 111 個 `client/assets/` 檔換名（清單中舊名是 `<`、新名是 `>`；對照表：`sudo docker run --rm --network none --entrypoint cat velosign/documenso:2.23.1-zhtw9 /opt/velosign-zhtw9/renames.tsv`）。多數只是引用的檔名變了（含 23 個瀏覽器端語系檔，聲明頁文字）。
   - 伺服器端：主打包檔、郵件範本（圖片替代文字、頁尾）、語系檔（郵件與聲明頁字串）。
   - 圖片與網站資訊：新增 `velosign-og.jpg`、`static/velosign-share-frame.png`、`velosign.webmanifest`；舊網址 `opengraph-image.jpg`、`static/og-share-frame2.png`、`site.webmanifest` 內容換成同一份。
   - 網站圖示：新增 `favicon-velosign.ico`、`favicon-velosign-16x16.png`、`favicon-velosign-32x32.png`、`apple-touch-icon-velosign.png`、`android-chrome-velosign-192x192.png`、`android-chrome-velosign-512x512.png`；六個舊檔名放同一份新圖。

   換名的原因：`/assets` 快取一年且標 immutable（CDN 也會快取），同檔名換內容不會生效。

4. 備份資料庫與部署設定到 `~/backups/velosign/pre-zhtw9-<時間>/`（內含 `.env`，目錄只給自己讀）：

   ```sh
   B="$HOME/backups/velosign/pre-zhtw9-$(date +%Y%m%d-%H%M%S)"
   (umask 077 && mkdir -p "$B")
   cp -p compose.yml .env "$B"/
   sudo docker compose exec -T database sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$B/documenso.dump"
   chmod 600 "$B/documenso.dump"
   sudo docker compose exec -T database pg_restore -l < "$B/documenso.dump" | grep -c 'TABLE DATA'   # 應大於 0
   echo "$B"
   ```

5. 只改 `compose.yml` 兩處：app 映像那一行，以及在 app 的 `NEXT_PUBLIC_DISABLE_SIGNUP` 下面加一行簽署理由（沒設定時 PDF 的 /Reason 是 `Signed by Documenso`）。**不可用舊的或備份的 `compose.yml` 整份覆蓋**（其他行可能在備份後改過，例如簽章憑證的掛載）：

   先改映像那一行並核對：

   ```sh
   sed -i 's#\(image: velosign/documenso:2\.23\.1-\)zhtw8$#\1zhtw9#' compose.yml
   diff "$B/compose.yml" compose.yml   # 應該只有 image 那一行
   ```

   確認只有那一行後，再加簽署理由：

   ```sh
   grep -q 'NEXT_PRIVATE_SIGNING_REASON' compose.yml || sed -i 's#^\( *\)NEXT_PUBLIC_DISABLE_SIGNUP:.*#&\n\1NEXT_PRIVATE_SIGNING_REASON: "Signed by VeloSign"#' compose.yml
   diff "$B/compose.yml" compose.yml   # 應該只有這兩行不同
   sudo docker compose config -q && echo 設定檔格式正確
   ```

   只影響之後簽署完成的文件；已簽好的 PDF 不會改。

6. 只重建 app：

   ```sh
   sudo docker compose up -d --no-deps app
   ```

7. 等 app 起來後確認：

   ```sh
   SITE=https://sign.velopulse.io
   curl -s -o /dev/null -w '%{http_code}\n' "$SITE/signin"             # 200
   curl -s "$SITE/signin" | grep -c 'github.com/cph0512/velosign'      # 大於 0
   curl -s -o /dev/null -w '%{http_code}\n' "$SITE/assets/public-legal-links-455386e3.js"   # 200
   curl -s -o /dev/null -w '%{http_code}\n' "$SITE/velosign-og.jpg"   # 200
   curl -s "$SITE/signin" | grep -o '<meta[^>]*>' | grep -ci documenso   # 0
   curl -s -o /dev/null -w '%{http_code}\n' "$SITE/favicon-velosign-32x32.png"   # 200
   curl -s "$SITE/signin" | grep -c 'favicon-velosign-32x32.png'        # 大於 0
   sudo docker compose exec -T app printenv NEXT_PRIVATE_SIGNING_REASON     # Signed by VeloSign
   ```

   再用瀏覽器（一般重新整理即可）看登入頁與一份 V2 簽署頁：兩頁都有「原始碼（AGPLv3）」連結、分頁圖示是藍底白色 V，主控台沒有錯誤。再開 `$SITE/articles/signature-disclosure`，服務名稱是 VeloSign。該頁的客服信箱來自 `NEXT_PUBLIC_SUPPORT_EMAIL`，沒設定時顯示上游的 `support@documenso.com`。通訊軟體自己會暫存舊的連結預覽，同一個網址可能過一段時間才換成新的。

## 回退

只把映像那一行改回去（簽署理由那一行可以留著）、只重建 app，然後確認 `/signin` 回 200：

```sh
sed -i 's#\(image: velosign/documenso:2\.23\.1-\)zhtw9$#\1zhtw8#' compose.yml
sudo docker compose up -d --no-deps app
```

zhtw9 沒有資料庫結構變更，回退不需要還原資料庫。

換版或回退當下已開著的分頁，若點進某頁沒有反應，重新整理即可。
