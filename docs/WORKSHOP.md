# MyPad macOS 教師研習｜模型金鑰與教學實作

## 換網卡後約 8 秒就顯示「DNS 位址更新未通過」

2026-12-28 共用登入站已修正。沿用原程式、網址、帳號和教室資料，不需重裝。

先前登入站向 DNS 業者查詢或寫入時，每次請求最多等 8 秒。業者即使已寫入，回覆較慢也可能顯示失敗。現在整段位址更新共用 25 秒上限，成功就往下進行。寫入結果不明時只讀回核對，不重送寫入。服務拒絕或限流仍可能提早結束。

1. 完成校園 Wi-Fi 認證並確認能上網。按「重新偵測」，選學生能連到的網卡，再按「啟動並開啟我的看板」。
2. 若「DNS 位址更新」未通過，展開「啟動診斷」，依提示稍後重試。持續失敗請複製診斷結果給維護人員，避免連續按啟動或刪除教室。
3. 若已進入「等待 DNS 更新」，這是另一個解析階段，通常最多 75 秒。換卡後仍查到舊位址時，最多等到 120 秒，可取消。持續失敗請資訊組檢查校內 DNS。
4. 保留真實 IP、虛擬 IP 與 Let’s Encrypt 公開憑證。請勿略過安全警告。確認 HTTPS 通過後，再讓學生掃描當次新碼。

四版相關自動測試 189 項全部通過（共用服務及 Windows 免啟用碼版 129、本機版 21、板橋國小版 21、macOS 版 18）。原登入站 8 項線上檢查在部署後兩輪均符合預期。校內實機、正式 DNS 寫入與同步、真人登入及受管 iPad 另列補測。

## 教師研習｜校園裡，哪裡最涼快？

五年級自然課比較樹下與操場的氣溫。教師選用 OpenAI 或 Gemini，從設定金鑰、預覽三欄六篇，到改寫第一題並核對發布紀錄。沒有金鑰也能匯入範例練習。

[下載 PowerPoint](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-Teacher-Workshop.pptx) · [三欄六篇操作說明](https://github.com/coollinyoung/mac-mypad/blob/main/docs/AI-LESSON.md) · [霧藍簡報](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-AI-Lesson.html) · [森林綠簡報](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-AI-Lesson-forest.html) · [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-macOS-Offline-v1.0.72.zip) · [部署包 SHA-256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-macOS-Offline-v1.0.72.zip.sha256)

PowerPoint 第 14～27 頁是五版共用課例。前 13 頁示範 Windows 免啟用碼版的登入操作。Mac 請依本版操作說明安裝並沿用原教室。研習請使用成人教師練習板，範例畫面採模擬回覆。真實 API 可能收費。

## AI 助教課例「校園裡，哪裡最涼快？」

[播放 14 頁課例](MyPad-AI-Lesson.html)　[複製教學需求](MyPad-AI-Lesson.html#5)　[沒金鑰也能匯入練習](MyPad-AI-Lesson.html#7)

在校方核准的成人練習板選用 OpenAI 或 Gemini，暫停投影後套用金鑰。開啟「AI 助教」，選「生成貼文」中的「欄位與貼文」，欄位數填 3，貼文總篇數填 6。貼入五年級自然課的教學需求，按「生成並預覽」。核對「先猜一猜」「實地測量」「用證據回答」各兩篇，將第一題改成填空句，確認後才發布。回到看板核對各欄，再到「紀錄」確認這次操作。

課例使用模擬回覆。請勿輸入學生個資。金鑰申請、實際生成及登入需要網路。請遵守各服務的年齡與使用限制。

## OpenAI 與 Gemini 生成及預覽修正

在「看板工具 → AI 共用金鑰」選擇服務並套用金鑰。「已設定」只代表本分頁已暫存金鑰。開啟「AI 助教 → 生成貼文」，先試一篇不含個資的題目，按「生成並預覽」，核對後再發布。

展開「指定模型」，留白使用預設值。OpenAI 改用 gpt-6.1-terra，Gemini 使用 gemini-4-hydrogen。若專案無權使用，請改選可用型號。費率依模型而異。失敗會保留題目，請依提示核對權限、額度或服務狀態後再手動重試。

[開啟互動講義](MyPad-AI-API.html)　·　[下載 A4 圖解](MyPad-AI-API.pdf)

1. 使用教師身分與成人隔離練習板。請先停止投影，用虛構任務示範，勿使用學生原作。
2. 在「看板工具 → AI 共用金鑰」選擇服務，按「查看 API 金鑰申請圖解」另開對應章節。按一下原看板分頁即可繼續。[Gemini 第 2～3 頁](MyPad-AI-API.html#p2) 或 [OpenAI 第 4～5 頁](MyPad-AI-API.html#p4)。互動講義可離線練習，不用申請金鑰。
3. 在 MyPad「功能與設定 → 看板工具 → AI 共用金鑰」選相同服務，貼上金鑰（⌘V）並按「套用」。從「AI 助教」產生一篇觀察任務，再到「學生參與統計」預覽一份模擬作品。同一看板分頁不用重填。
4. 依[教師操作說明](AI-LEARNING.md)完成覆核。結束前請清除金鑰並登出。

## 畫筆、步驟與蓋章後，背景維持滿版

在內容較少的看板開啟「畫筆」，畫第一筆、放置步驟編號或蓋章時，背景會持續覆蓋整個視窗。按「復原」「重做」或「完成」後，底部也不會露出底色。

若筆跡超出視窗，仍可用「移動」捲動查看。既有背景、貼文及畫記都會保留，無須重新設定。更新完成後，請先儲存工作再重新整理原看板。
