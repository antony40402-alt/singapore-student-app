# 新加坡學生參訪 App

這是一個純靜態、手機優先、可離線使用的學生參訪 App。沒有 React、Next.js、Firebase、Supabase、Google Maps API、CDN 或任何需要到期續約的外部服務。

## 功能

- 每日行程與集合倒數
- Google Maps、Apple Maps、Organic Maps 外開連結
- MRT 與每日路線 placeholder，可替換為授權地圖
- 新加坡緊急電話、代表處與醫院資訊，支援 `tel:`
- 支出紀錄使用 `localStorage`，可匯出 CSV
- PWA manifest 與 Service Worker，可在 HTTPS 或 localhost 下離線快取 App shell

## 本機開啟

直接打開 `index.html` 可以瀏覽主要功能。Service Worker 需要 HTTPS 或 localhost，因此若要測試離線快取，請在資料夾內啟動簡單靜態伺服器：

```bash
python -m http.server 8080
```

然後開啟 `http://localhost:8080/`。

## 部署到 GitHub Pages

1. 將本資料夾內容推到 GitHub repository。
2. 到 repository 的 Settings → Pages。
3. Source 選擇要部署的 branch 與根目錄。
4. 發布後使用 GitHub Pages 提供的 HTTPS 網址開啟。

GitHub Pages 是靜態託管，不需要後端、不需要 API key，也沒有 App 內資料庫。學生新增的支出只會存在自己的手機瀏覽器 localStorage。

## 安裝到手機主畫面

iPhone Safari：開啟 GitHub Pages 網址 → 分享 → 加入主畫面。

Android Chrome：開啟 GitHub Pages 網址 → 選單 → 加到主畫面或安裝應用程式。

第一次開啟後，瀏覽器會快取 App shell。離線時仍可查看行程、緊急資訊、placeholder 地圖與既有支出紀錄；外部地圖連結需要網路或對應地圖 App 的離線資料。

## 編輯行程資料

主要資料集中在 `app-data.js` 的 `window.APP_DATA`。可以修改：

- `gather`：集合時間、地點與提醒
- `days`：每日行程、時間、備註、地圖搜尋字串
- `emergency`：電話、醫院、代表處資訊

修改後若已部署，請重新整理網頁。若 Service Worker 快取未立即更新，可變更 `service-worker.js` 的 `CACHE_NAME` 版本字串，例如從 `v1` 改成 `v2`。

## 地圖與授權提醒

本 App 不嵌入 Google Maps，不使用 Google Maps JavaScript API，也不需要 Google Maps API key。地圖按鈕只會外開：

- Google Maps 搜尋連結
- Apple Maps 搜尋連結
- Organic Maps deep link
- 複製地點文字

`assets/maps/` 內的 SVG 是 placeholder，不是正式 MRT 或路線圖。正式發布前請自行替換為有授權的圖檔，或保留 placeholder 並告知學生以外部地圖 App 查詢。

## 支出資料與隱私

支出紀錄只保存在使用者裝置的瀏覽器 localStorage，不會上傳、不會同步，也沒有後端備份。清除瀏覽器資料、換手機或使用不同瀏覽器都可能看不到原本紀錄。重要資料請使用 CSV 匯出備份。
