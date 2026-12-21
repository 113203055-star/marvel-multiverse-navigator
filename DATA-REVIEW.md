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

現階段 verified 代表已依列出的網頁查核關鍵資訊，並非官方背書或使用者已完成人工查核。disputed 已附說明。未進行大量抓取或複製百科，不包含圖片。以上保留為 2026-12-19 首批紀錄。


# 第二批資料擴充｜2026-12-21

使用者調整收錄目標：不硬性要求 50 筆，優先反覆登場、已有獨立系列或具重要跨宇宙關聯的世界。保留原先五筆；新增十八筆宇宙、二十項關聯。未以完整出場次數排名。Earth-838 主要登場於一部電影，因對 MCU 多宇宙理解重要而例外收錄。MC2 為有自身系列的世界，不新增 What If...? 單篇宇宙。

**查核層級與限制**：本批使用網頁搜尋取得官方閱讀清單、官方影片／遊戲資料、出版經銷目錄、漫畫期刊索引及具編輯機制媒體的內容。來源網址與支持事項均在正式 JSON 可見。未直接閱讀原漫畫原頁或觀看影片重查對白，因此常見宇宙編號標為 common；未證實最早登場的資料省略。未將搜尋結果的動畫版本與漫畫／真人版本合併。沒有把不同電影或不同漫畫作品直接視為不同宇宙。verified 僅表示所列公開資料支持關鍵敘述，非使用者已完成人工覆核。

## 新增宇宙證據索引

| 宇宙 | 主要查核來源（完整證據見 JSON） |
|---|---|
| Earth-295 天啟紀元宇宙 | [Marvel Comics — The X-Men’s Major Alternate Timelines](https://share.marvel.com/comics/discover/2519/the-x-mens-major-alternate-timelines)（S）；[Marvel Comics — 80th Anniversary: The 90s](https://share.marvel.com/comics/discover/1381/80th-anniversary-the-90s)（S）；[CMRO — Earth-295 Reading Order](https://marvelreading.com/index.php/universe/earth-295)（A）；[MarvelDirectory — Reality-295](https://www.marveldirectory.com/reality.php?slug=reality-295)（A） |
| Earth-811 未來昔日宇宙 | [Marvel Comics — The X-Men’s Major Alternate Timelines](https://share.marvel.com/comics/discover/2519/the-x-mens-major-alternate-timelines)（S）；[CMRO — Wolverine: Days of Future Past #1](https://marvelreading.com/index.php/listing/wolverine-days-of-future-past-1997-1)（A）；[CMRO — X-Men Days of Future Past: Doomsday #4](https://marvelreading.com/index.php/listing/x-men-days-of-future-past-doomsday-2023-4)（A）；[MarvelDirectory — Reality-811](https://www.marveldirectory.com/reality.php?slug=reality-811)（A） |
| Earth-928 原版漫威2099宇宙 | [CMRO — Earth-928 Reading Order](https://marvelreading.com/index.php/universe/earth-928)（A）；[CMRO — Spider-Man 2099 Meets Spider-Man #1](https://marvelreading.com/index.php/listing/spider-man-2099-meets-spider-man-1995-1)（A）；[Marvel Comics — Hispanic and Latin American Heritage Month](https://share.marvel.com/comics/discover/1459/hispanic-and-latin-american-heritage-month)（S）；[CMRO — Amazing Spider-Man (2014) #14](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-14)（A） |
| Earth-2149 漫威殭屍宇宙 | [CMRO — Earth-2149 Reading Order](https://marvelreading.com/index.php/universe/earth-2149)（A）；[Marvel Comics — Captain Americas of the Multiverse](https://share.marvel.com/comics/discover/2376/captain-americas-of-the-multiverse)（S）；[Grand Comics Database — Headpool](https://www.comics.org/character/58231/)（A）；[Marvel Comics — Deadpool Variants of the Multiverse](https://share.marvel.com/comics/discover/2444/deadpool-variants-of-the-multiverse)（S） |
| Earth-807128 暮狼尋鄉原版宇宙 | [CMRO — Earth-807128 Reading Order](https://marvelreading.com/universe/earth-807128)（A）；[Marvel Comics — Old Man Logan](https://share.marvel.com/comics/discover/589/old-man-logan)（S）；[CMRO — Amazing Spider-Man (2014) #12](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-12)（A） |
| Earth-58163 M皇室宇宙 | [Marvel Comics — The X-Men’s Major Alternate Timelines](https://share.marvel.com/comics/discover/2519/the-x-mens-major-alternate-timelines)（S）；[Marvel Previews — June 2022](https://media.dcbservice.com/downloads/Marvel%20Previews%2006-2022.pdf#page=66)（S）；[CMRO — House of M: Avengers #1](https://marvelreading.com/index.php/listing/house-of-m-avengers-2008-1)（A）；[CMRO — The Pulse: House of M Special #1](https://marvelreading.com/listing/the-pulse-house-of-m-special-2005-1)（A） |
| Earth-65 蜘蛛關宇宙 | [Marvel Comics — Ghost-Spider](https://share.marvel.com/comics/discover/1029/ghost-spider)（S）；[Grand Comics Database — Web Warriors #1](https://www.comics.org/issue/1493153/)（A）；[CMRO — Web Warriors #10](https://marvelreading.com/index.php/listing/web-warriors-2016-10)（A） |
| Earth-90214 黑色蜘蛛人宇宙 | [Grand Comics Database — Spider-Man](https://www.comics.org/character/6122/)（A）；[Grand Comics Database — Web Warriors #1](https://www.comics.org/issue/1493153/)（A）；[CMRO — Web Warriors #10](https://marvelreading.com/index.php/listing/web-warriors-2016-10)（A）；[Marvel Comics — Ghost-Spider](https://share.marvel.com/comics/discover/1029/ghost-spider)（S） |
| Earth-8311 蜘蛛豬宇宙 | [Grand Comics Database — Web Warriors #1](https://www.comics.org/issue/1493153/)（A）；[CMRO — Web Warriors #10](https://marvelreading.com/index.php/listing/web-warriors-2016-10)（A）；[Marvel Comics — Ghost-Spider](https://share.marvel.com/comics/discover/1029/ghost-spider)（S） |
| Earth-50101 印度蜘蛛人宇宙 | [Grand Comics Database — Web Warriors #1](https://www.comics.org/issue/1493153/)（A）；[CMRO — Web Warriors #10](https://marvelreading.com/index.php/listing/web-warriors-2016-10)（A）；[CMRO — Amazing Spider-Man (2014) #14](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-14)（A）；[Marvel Comics — Ghost-Spider](https://share.marvel.com/comics/discover/1029/ghost-spider)（S） |
| Earth-833 蜘蛛英國宇宙 | [Grand Comics Database — Web Warriors #1](https://www.comics.org/issue/1493153/)（A）；[CMRO — Web Warriors #10](https://marvelreading.com/index.php/listing/web-warriors-2016-10)（A）；[CMRO — Amazing Spider-Man (2014) #12](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-12)（A）；[Marvel Comics — Ghost-Spider](https://share.marvel.com/comics/discover/1029/ghost-spider)（S） |
| Earth-138 龐克蜘蛛人宇宙 | [PRH Comics Retail — Spider-Punk: Battle of the Banned](https://prhcomics.com/book/?isbn=9781302934620)（B）；[PRH Comics Retail — Spider-Punk: Arms Race](https://prhcomics.com/book/?isbn=9781302958084)（B）；[CMRO — Amazing Spider-Man (2014) #14](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-14)（A）；[CMRO — Amazing Spider-Man (2014) #12](https://marvelreading.com/index.php/listing/amazing-spider-man-2014-12)（A） |
| Earth-982 MC2 宇宙 | [Grand Comics Database — Spider-Girl](https://www.comics.org/character/6254/)（A）；[Grand Comics Database — Spider-Man](https://www.comics.org/character/6122/)（A）；[CMRO — Spider-Girl #16](https://marvelreading.com/index.php/listing/spider-girl-1998-16)（A）；[CMRO — Web Warriors #6](https://marvelreading.com/index.php/listing/web-warriors-2016-6)（A） |
| Earth-1048 Insomniac 蜘蛛人遊戲宇宙 | [PlayStation — Marvel’s Spider-Man 2](https://www.playstation.com/zh-hant-tw/games/marvels-spider-man-2/)（S）；[CMRO — Spider-Geddon #0](https://marvelreading.com/index.php/listing/spider-geddon-2018-0-a-story)（A）；[CMRO — Marvel’s Spider-Man 2 #1](https://marvelreading.com/index.php/listing/marvels-spider-man-2-2023-1)（A） |
| Earth-120703 驚奇再起蜘蛛人宇宙 | [Sony Pictures — The Amazing Spider-Man](https://www.sonypictures.com/movies/theamazingspiderman)（S）；[Sony Pictures — The Amazing Spider-Man 2](https://www.sonypictures.com/movies/theamazingspiderman2)（S）；[Sony Pictures — Spider-Man: No Way Home](https://www.sonypictures.com/movies/spidermannowayhome)（S）；[Grand Comics Database — Spider-Man, The Amazing Spider-Man film series](https://www.comics.org/character/6122/character_origin_universe/447/)（A） |
| Earth-10005 福斯 X 戰警／死侍宇宙 | [The Walt Disney Company — Kevin Feige on Deadpool & Wolverine](https://thewaltdisneycompany.com/news/deadpool-and-wolverine-kevin-feige/)（S）；[GamesRadar+ — Is Deadpool and Wolverine part of the MCU?](https://www.gamesradar.com/entertainment/marvel-movies/is-deadpool-and-wolverine-part-of-the-mcu/)（B）；[TGV Cinemas — How to Watch X-Men Movies in Order](https://www.tgv.com.my/fun/blog/x-men-movies-in-order/)（B）；[The Direct — Marvel Studios Officially Unveils the MCU’s 10th Alternate Earth](https://thedirect.com/article/marvel-studios-mcu-alternate-earth)（B） |
| Earth-688 猛毒電影宇宙 | [Sony Pictures — Venom: Let There Be Carnage](https://www.sonypictures.com/movies/venomlettherebecarnage)（S）；[The Direct — Marvel Officially Debuts 15th Major Cinematic Spider-Man Universe](https://thedirect.com/article/marvel-cinematic-spider-man-universes)（B）；[ComicBook.com — Spider-Man: No Way Home Writer Reveals Venom Deleted Scenes](https://comicbook.com/movies/news/spider-man-no-way-home-venom-cut-deleted-scenes-alternate-writer/)（B） |
| Earth-838 光照會宇宙 | [TIME — What Doctor Strange in the Multiverse of Madness Can Tell Us About the Future of the MCU](https://time.com/6174219/doctor-strange-2-mcu-future/)（B）；[Los Angeles Times — How the Doctor Strange Illuminati death scene came to life](https://www.latimes.com/entertainment-arts/movies/story/2022-05-16/doctor-strange-illuminati-explainer-sam-raimi-michael-waldron)（B）；[The Direct — Marvel Studios Officially Unveils the MCU’s 10th Alternate Earth](https://thedirect.com/article/marvel-studios-mcu-alternate-earth)（B） |

## 關聯與篩選

- rel-616-295-branch：Legion 回到過去改變歷史，導致天啟紀元的替代現實；這不是漫畫主宇宙的正常歷史。（來源：MarvelDirectory — Reality-295、Marvel Comics — The X-Men’s Major Alternate Timelines）
- rel-616-811-future：《未來昔日》描繪 X 戰警面對的替代未來，哨兵統治與主宇宙的發展形成對照。（來源：Marvel Comics — The X-Men’s Major Alternate Timelines、MarvelDirectory — Reality-811）
- rel-616-928-2099：1995 年《Spider-Man 2099 Meets Spider-Man》將主宇宙與原版 2099 蜘蛛人放進同一跨時空故事。（來源：CMRO — Spider-Man 2099 Meets Spider-Man #1、CMRO — Earth-928 Reading Order）
- rel-1610-2149-zombies：《Ultimate Fantastic Four #22》描繪原終極宇宙的驚奇四超人遭遇殭屍世界。（來源：Marvel Comics — Captain Americas of the Multiverse、CMRO — Earth-2149 Reading Order）
- rel-2149-616-headpool：來自殭屍世界的 Headpool 進入主流漫畫 Deadpool 的故事，後續出現在 Deadpool Corps。（來源：Grand Comics Database — Headpool、Marvel Comics — Deadpool Variants of the Multiverse）
- rel-807128-616-spiderverse：《Amazing Spider-Man (2014) #12》出場索引同時列出荒土世界的 Ashley Barton 與主宇宙 Jessica Drew，屬蜘蛛宇宙事件的交會。（來源：CMRO — Amazing Spider-Man (2014) #12）
- rel-616-58163-house-of-m：2005 年 House of M 事件中 Wanda 改寫原有現實，形成由變種人主導的世界。（來源：Marvel Previews — June 2022、Marvel Comics — The X-Men’s Major Alternate Timelines、CMRO — House of M: Avengers #1）
- rel-65-616-gwen：《Ghost-Spider (2019) #1》明確描寫 Gwen 往返 Earth-65 與 Earth-616，在主宇宙求學並行俠仗義。（來源：Marvel Comics — Ghost-Spider）
- rel-65-90214-web-warriors：Gwen 與 Spider-Man Noir 在《Web Warriors #1》及後續連載共同出場，屬跨宇宙蜘蛛英雄團隊。（來源：Marvel Comics — Ghost-Spider、Grand Comics Database — Web Warriors #1、CMRO — Web Warriors #10）
- rel-65-8311-web-warriors：Gwen 與 Spider-Ham 在《Web Warriors #1》及後續連載共同出場，屬跨宇宙蜘蛛英雄團隊。（來源：Marvel Comics — Ghost-Spider、Grand Comics Database — Web Warriors #1、CMRO — Web Warriors #10）
- rel-65-50101-web-warriors：Gwen 與 Spider-Man India 在《Web Warriors #1》及後續連載共同出場，屬跨宇宙蜘蛛英雄團隊。（來源：Marvel Comics — Ghost-Spider、Grand Comics Database — Web Warriors #1、CMRO — Web Warriors #10）
- rel-65-833-web-warriors：Gwen 與 Spider-UK 在《Web Warriors #1》及後續連載共同出場，屬跨宇宙蜘蛛英雄團隊。（來源：Marvel Comics — Ghost-Spider、Grand Comics Database — Web Warriors #1、CMRO — Web Warriors #10）
- rel-616-138-spiderverse：《Amazing Spider-Man (2014) #12》索引列出主宇宙 Jessica Drew 與 Earth-138 Spider-Punk，兩者參與 Spider-Verse。（來源：CMRO — Amazing Spider-Man (2014) #12、PRH Comics Retail — Spider-Punk: Battle of the Banned）
- rel-982-616-web-warriors：《Web Warriors #6》同時收錄 MC2 的 May Parker 與 Earth-616 的 Spider-Girl，使兩個漫畫連續性在跨宇宙作品中交會。（來源：CMRO — Web Warriors #6、Grand Comics Database — Spider-Girl）
- rel-1048-616-spider-geddon：《Spider-Geddon #0》收錄遊戲世界的蜘蛛人與漫畫 Earth-616 的 Superior Spider-Man，共同參與漫畫跨宇宙故事。（來源：CMRO — Spider-Geddon #0、PlayStation — Marvel’s Spider-Man 2）
- rel-120703-mcu-nwh：《無家日》中驚奇再起系列的人物跨至 MCU，Electro 與 Lizard 等反派在 Sony 官方電影資料中列出。（來源：Sony Pictures — The Amazing Spider-Man、Sony Pictures — The Amazing Spider-Man 2、Sony Pictures — Spider-Man: No Way Home）
- rel-120703-raimi-nwh：《無家日》讓三個真人蜘蛛人電影系列的角色交會；這兩個系列原本是各自獨立的電影連續性。（來源：Sony Pictures — The Amazing Spider-Man、Sony Pictures — Spider-Man: No Way Home）
- rel-10005-mcu-deadpool：《死侍與金鋼狼》開場 Wade 到 MCU Earth-616 嘗試加入復仇者聯盟，兩個原本分開的電影世界因此直接發生連結。（來源：GamesRadar+ — Is Deadpool and Wolverine part of the MCU?、TGV Cinemas — How to Watch X-Men Movies in Order）
- rel-688-mcu-venom：Eddie Brock 在《無家日》片尾出現在 MCU 並消失；兩個真人電影連續性在跨宇宙事件中短暫交會。（來源：ComicBook.com — Spider-Man: No Way Home Writer Reveals Venom Deleted Scenes、The Direct — Marvel Officially Debuts 15th Major Cinematic Spider-Man Universe）
- rel-mcu-838-strange：《奇異博士2：失控多重宇宙》中 America Chavez 與奇異博士抵達 838 世界，遇到該世界的 Illuminati。（來源：TIME — What Doctor Strange in the Multiverse of Madness Can Tell Us About the Future of the MCU、Los Angeles Times — How the Doctor Strange Illuminati death scene came to life）

## 尚待查證與驗收
- 原版 2099、暮狼尋鄉與各後續相似變體不一律合併。Fox 電影時間線改寫及分支尚需後續細分，勿自行宣稱所有片段是同一歷史。
- 遊戲目前僅收錄具來源與跨漫畫關聯的 Insomniac 蜘蛛人世界；其他遊戲待個別核對。不為配額補入臆測資料。
- 未逐一以瀏覽器開啟全部外部網址、閱覽原作或確認圖片授權；本批不新增圖像。
- 23 個宇宙都有至少一條關聯，程式結構驗證及擴充回歸測試已通過；詳見 TEST-REPORT.md。新版需上傳 GitHub，再做線上測試。
