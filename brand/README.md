# 品牌圖與換圖步驟

VeloSign 的標誌分兩處：

1. **程式內建標誌與頁面標題**：建置時由 `scripts/replace-zhtw8.mjs` 換掉。
   頁首標誌改成文字 SVG「VeloSign」／「V」，三個內建 PNG 由同一支腳本用 `sharp` 產生，不需要另放圖檔。
2. **信件、完成證書、簽署頁的組織品牌標誌**：使用本資料夾的 `velosign-logo.png`。
   以管理員登入 → 組織設定 → 品牌（Branding）→ 啟用自訂品牌 → 上傳 `velosign-logo.png`，公司資訊填 `VeloSign`。

線上站另外以資料庫設定開啟了 `allowCustomBranding` 與 `hidePoweredBy` 兩個組織旗標。這是站台資料設定，不是程式修改。

`velosign-og.jpg`（連結預覽圖，1200×630）與 `velosign-share-frame.png`（分享圖底框）由 zhtw9 建置時放進映像。

`icons/` 是網站圖示（favicon、手機桌面圖示），由 `icons/make-icons.cjs` 產生，同樣在 zhtw9 建置時放進映像。
