# Marvel Multiverse Navigator

漫威多元宇宙知識導覽平台｜MVP 1.0

**目前階段：核心網站開發版，待瀏覽器驗收。** 四頁、搜尋、分類、詳細頁、關聯等已實作；程式邏輯及資料驗證通過。正式資料庫為 5 筆宇宙、5 筆關聯（已依公開網頁查核；待人工覆核）；尚未公開部署、錄製 Demo 或完成瀏覽器測試。詳見 TEST-REPORT.md。

## 目標
以繁體中文呈現漫威漫畫、MCU 真人影視、其他漫威真人電影、遊戲宇宙，透過可點擊關聯卡片及說明讓入門者理解不同宇宙。初版目標 50 筆、最低 30 筆可查證資料，排除動畫與 What If...?。

## 開發入口
- SPEC.md：八項 Grill 決策、功能規格、驗收標準及繳交要求。
- AGENTS.md：AI 與人工維護規範。
- data/schema.json：JSON Schema Draft 2020-12 資料契約。
- data/universes.json、data/relationships.json：正式資料陣列，首批 5 筆宇宙及 5 筆關聯。詳見 DATA-REVIEW.md。

## 專案結構
四個 HTML 頁面、css/、js/、data/、assets/images/、assets/icons/、tests/。CSS、JS 與測試已實作，空素材資料夾使用 .gitkeep 保留。

## 本機預覽
解壓縮後，以終端機進入專案根目錄，可用 Python 3 啟動靜態服務：
```sh
python -m http.server 8000
```
Windows 也可使用 `py -m http.server 8000`。開啟 http://localhost:8000/ 查看網站開發版。JSON fetch 需要 HTTP 服務，不要以 file:// 直接開啟 HTML。若要補 Demo 或 GitHub 連結，編輯 js/config.js 中的 DEMO_URL 與 REPO_URL（只填真實網址）。

## 新增資料
1. 閱讀 AGENTS.md 的來源、媒介、查證及授權規則。
2. 在公開網站外整理候選資料；核對宇宙 ID、編號、名稱與來源。
3. 只將 verified 或已說明的 disputed 資料加入 universes.json。
4. 將已查證且兩端存在的關聯加入 relationships.json。
5. 以兩個檔案構成 {"universes": [...], "relationships": [...]} 物件對照 schema.json 驗證，再檢查跨檔引用、重複及來源內容。空陣列只代表格式合法，並不符合正式資料量。
6. 依 TEST-REPORT.md 執行程式測試，再執行 SPEC.md 的瀏覽器驗收並記錄實際結果。

## 部署計畫
完成核心功能後，將本專案根目錄內所有檔案上傳至 GitHub Repository，於 Settings → Pages 選擇對應分支與根目錄發布（實際介面依當時 GitHub 設定）。部署後驗證公開網站、來源連結及頁面跳轉，再填入首頁 Repo 與三分鐘內 YouTube Demo 的真實連結。現在沒有公開網站或影片。

## 聲明
非官方、課程用途的漫威知識導覽專案。原創介面不代表獲 Marvel 授權；作品名稱及相關商標屬各權利人。資料依據可追溯來源重新整理；不使用未確認權限的圖片。
