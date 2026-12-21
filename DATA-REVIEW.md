# 首批資料查核紀錄｜2026-12-19

## 範圍與方法
經 AI 網頁搜尋、檢閱來源摘要與重點頁面、重新撰寫繁體中文摘要，轉成符合原 Schema 的資料。來源逐筆存放在 JSON，包含可追溯網址、標題、等級及具體支持事項。這不是人工逐頁閱讀漫畫或電影後的獨立驗證；使用者仍需覆核後再公開部署。不引用 AI 回答作為證據，不採用未確認權限的圖片。

| 宇宙 | 主要證據 | 保留事項 |
|---|---|---|
| 漫畫 Earth-616 | Marvel 官方 Ghost-Spider、Secret Wars 閱讀清單；ComicBook.com 對主漫畫世界的說明 | 漫畫歷史起點涉及回溯設定與命名，首次登場欄位省略 |
| 漫畫 Earth-1610 | ComicBook.com 新終極閱讀指南；Marvel 官方 Ultimate Spider-Man 及 Secret Wars | 1610 在二手指南有明確用法，未讀原始命名頁；列 common |
| 漫畫 Earth-6160 | PRH 經銷目錄、Marvel 官方新 Ultimate 閱讀清單、ComicBook.com 新終極與角色專題 | 首次登場據指南，未直接核對原作命名頁；PRH 是經銷目錄，保守歸 B |
| MCU 主宇宙 | Disney 2011 投資人會議、Sony 無家日、SlashFilm 編號說明 | 616 為電影對白的媒體轉述；199999 為 2008 手冊的媒體轉述，尚未取得手冊原頁，標記 disputed |
| 山姆雷米蜘蛛人宇宙 | Sony 官方 Spider-Man 與 Spider-Man 2、No Way Home；The Direct 與 Complete Marvel Reading Order | 96283 有兩個二手來源支持，未查到官方原頁，列 common |

## 關聯
- 616 ↔ 1610：Secret Wars 漫畫事件（官方）。
- 1610 → 6160：Maker（媒體指南、Marvel 官方新 Ultimate）。
- 616 ↔ 6160：Ultimate Invasion（媒體專題）。
- Raimi → MCU：No Way Home 跨宇宙角色（Sony 官方、媒體）。
- 漫畫 616 → Raimi：原始蜘蛛人漫畫的真人電影改編（Sony 官方、Marvel 官方作品索引）；不是劇情連通。

## 已執行資料檢查
- JSON Schema Draft 2020-12 結構檢查：通過。
- 宇宙 ID、關聯 ID、每筆來源 ID 唯一性：通過。
- 宇宙編號、首次登場的來源 ID 可對應同筆 sources：通過。
- 關聯兩端存在、無自我連結、同類型同向／無向邊無重複：通過。
- 五個宇宙皆有至少一條關聯：通過。
- 實際筆數：5 宇宙、5 關聯，漫畫 3、MCU 1、其他電影 1、遊戲 0。
- 未執行：使用者人工覆核、網站功能測試、所有外部連結逐一瀏覽器驗收、原始手冊頁面核查與素材授權審查。

現階段 verified 代表已依列出的網頁查核關鍵資訊，並非官方背書或使用者已完成人工查核。disputed 已附說明。未進行大量抓取或複製百科，不包含圖片。下一階段可用五筆資料實作搜尋、分類、詳細頁和關聯卡片。
