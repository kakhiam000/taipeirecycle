# 台北回收日

臺北市回收分類、收運星期、清運站點及提醒工具。純 HTML、CSS、JavaScript，無須安裝套件或設定金鑰。匯出自網站第 3 版。

## GitHub Pages

1. 在 GitHub 建立空白儲存庫，例如 taipei-recycle。若選 Public，任何人都能讀取原始碼。
2. 解壓縮後，將資料夾內的檔案上傳到 main 分支根目錄。確認打開儲存庫就能看到 index.html。
3. 在 Settings → Pages 選 Deploy from a branch，指定 main 和 / (root)，按 Save。
4. 等待部署完成，從 Pages 開啟網站。首次連網開啟後，等頁尾顯示「離線資料已就緒」，再測試斷網重開。

[GitHub Pages 官方說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 本機測試與維護

在解壓縮目錄執行 `python3 -m http.server 8000`，開啟 http://localhost:8000/ 。直接雙擊 HTML 無法測試離線快取。

- index.html 包含頁面和樣式，art.js 與 icon.svg 提供插圖和圖示。
- app.js 包含分類、星期、捷徑設定說明與行事曆匯出。捷徑自動化須在 iPhone 上建立。假日異動請查市府公告。
- locations.js 處理站內查詢。stops.js 收錄 2026-12-03 的 4,012 筆預定班次，未自動更新。各欄依序為行政區、里別、路線、車次、抵達時間、離開時間、地點。
- app.webmanifest 與 sw.js 使用相對路徑，可部署在子目錄。更新內容時請同步變更 sw.js 的 version，新增資源也要加入快取清單。

清運資料取自[臺北市環保局，臺北市垃圾車點位路線資訊](https://data.taipei/dataset/detail?id=6bb3304b-4f46-4bb0-8cd1-60c66dcd1cae)，依[政府資料開放授權條款第 1 版](https://data.gov.tw/license)整理。分類參考臺北市資源回收分類與回收時間一覽表及市府廚餘新制。
