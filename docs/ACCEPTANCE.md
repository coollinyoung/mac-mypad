# MyPad macOS 免啟用碼版 v1.0.51 驗收紀錄

**安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋，請停止安裝並保留提示，請勿停用防護。

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [建置紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269) · [建置提交](https://github.com/coollinyoung/mac-mypad/tree/be94e888f4640d5ea7a4f3bfc397da44984366e5) · [v1.0.50 歷史驗收](https://github.com/coollinyoung/mac-mypad/blob/018a8976f39111bbcf655bd0c159b33aa2c822f0/docs/ACCEPTANCE.md)

## 軟體更新與安全停板

啟動器左側「軟體更新」→「檢查更新」，或「資料與備份」→「版本資訊」→「檢查更新」。新版可下載、取消、核對 SHA-256 及在 Finder 定位。檢查與下載期間繼續授課。確認「安裝更新」後再次核對檔案與磁碟映像，安全停止看板，開啟 DMG 並退出。由教師將 MyPad 拖入「應用程式」，保留原使用者、資料目錄、網址和鑰匙圈。v1.0.50 及更早的 Mac 版必須先手動安裝這次更新。

- 兩種 macOS 執行器都用新版更新模組模擬較舊版號，從公開來源偵測並下載當時的 v1.0.50，通過 SHA-256、隔離標記及 hdiutil 映像驗證。測試接收停板、開啟及退出要求，未替換執行器的應用程式。兩種架構均掛載 v1.0.51，點擊側欄並經 preload 與 IPC 核對版本，另以隔離教室實測停板和重啟。
- WebKit 在最小視窗 760 × 610 點擊兩個入口，驗證離線重試、下載、狀態與確認安裝。測試含拒絕非正式版號、非預期來源、錯誤檔名及雜湊、半途取消、下載後遭修改、備份忙碌與 Finder 開啟失敗。
- 封裝自測與桌面實際安裝分開驗收。教師電腦上從舊版拖移替換、重開機及校內登入仍待實測。

## 開啟我的看板

WebKit 另測兩個開啟按鈕、原 IP 未受信任時再次核對教室 CA、完整邀請及失敗重試。Mac 執行器使用系統開啟指令，分別叫用預設瀏覽器、Safari 和 Google Chrome，並檢查本機測試頁的 HTTP 請求。Chrome 先以執行器專用的暫存設定檔啟動，驗證已開啟的 Chrome 可接收連結。產品不會代為完成瀏覽器首次設定。教室使用 HTTPS，另以隔離主機測試。校內實機與成人教師真人登入仍待確認。

| 執行器 | 系統預設 | Safari | Chrome |
|---|---|---|---|
| Apple Silicon | 收到請求 | 收到請求 | 收到請求 |
| Intel | 收到請求 | 收到請求 | 收到請求 |

[第一輪相容測試](https://github.com/coollinyoung/mac-mypad/actions/runs/51626502568)在只保留單一通知處理函式的模擬環境中出現兩項斷線清理失敗。新版將更新進度併入原通知流程，保留斷線時清除舊網址與 QR 的行為。本機以 760 × 610、960 × 720 及 1160 × 840 三種視窗重測，在顯示下載進度時模擬斷線，舊網址和 QR 均清除，也能返回更新頁取消下載。首輪未發布。

## GitHub Actions

| 作業 | 驗收結果 |
|---|---|
| [windows-source · 159576737030](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269/job/159576737030) | 唯讀 Windows v1.0.49 基準，12 項測試通過，匯出四份合成備份。 |
| [mac · 159577290797](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269/job/159577290797) | macOS 15 Apple Silicon，20 項 Mac 測試、35 項相容測試、25 次 iPhone WebKit 模擬通過，還原 Windows 並匯出四份 Mac 備份，建置及驗證通用 DMG。 |
| [windows-restore · 159581083407](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269/job/159581083407) | Windows 隔離還原 Mac 備份，核對整機與單板格式及權限。 |
| [intel · 159581083383](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269/job/159581083383) | macOS 15 Intel，下載同一個通用 DMG，核對 SHA-256、掛載、啟動與備份還原。 |

本次 Actions 無失敗或跳過。iPhone SE、13 Mini、15、15 Pro Max、15 橫向各五次。本機 Windows 工作站另以 Mac 組裝模組執行 25 項看板測試，涵蓋 Google 與新北教師模擬登入、iPad Mini、iPad Pro 11 橫向及 QR 導向。各組範圍有重疊。

## 安裝檔完整性

| 檔案 | SHA-256 |
|---|---|
| [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.51/MyPad-macOS-1.0.51-universal.dmg)（270,467,259 位元組） | `f19d072c7b8e4f6468a3ebdc018ebede7c6d3253a70b5455cb38871164c3b3ea` |
| [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.51/MyPad-macOS-1.0.51-universal.dmg.sha256)（99 位元組） | `915c8688d3439fd8344654a56a9a642eb033a983e466e4358a8351e32ef930e3` |
| [Actions 外層 ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51627024269/artifacts/17783999204)（限期保存） | `402b1679291acac77d794cf95c2f7ab06fa4db41a431a47b225c3e7549025f49` |

兩種架構均完成 hdiutil 驗證、唯讀掛載、codesign 深度完整性檢查、版號及內附說明核對。主程式、Electron Framework 和四個 Helper 均含 arm64 及 x86_64。從映像內的 App 啟動隔離教室，經 preload 及 IPC 核對應交付的網址，外部呼叫由自測接收。另驗證 HTTPS、QR、教師認領前狀態、ZIP 還原、SQLite 完整性及主機重啟後原網址與資料目錄。未進行整台電腦重開機。

## 公開下載驗收

2026-12-25 00:52:40（臺灣時間）正式發布 [v1.0.51](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.51)，Release ID 496378276，標籤提交 [`5c7b1f02563a88202ae2ed055d478b9d9221b847`](https://github.com/coollinyoung/mac-mypad/tree/5c7b1f02563a88202ae2ed055d478b9d9221b847)。與建置提交相比只更新 README 與驗收紀錄。發布時為 Latest，非草稿、非預發行。

2026-12-25 00:54:42（臺灣時間）完成未登入公開回讀。專案首頁、固定版號與 [Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) 均回應 HTTP 200，確認安裝限制、附件及雜湊。固定版號 DMG 以 HTTP 200 完整讀取，Latest DMG 以 HTTP 200 完整讀取。每條路徑各取回 270,467,259 位元組並實算 SHA-256，均與同一路徑的公開校驗檔、Actions 及本機原檔相符。兩份校驗檔均回應 HTTP 200 且內容與檔名一致。另核對 v1.0.49 與 v1.0.50 固定發布頁及標籤，v1.0.50 的發行識別碼、兩個附件的識別碼、網址、大小與雜湊均維持原值。

2026-12-25 00:53:13（臺灣時間）在 Windows 工作站以隔離的 WebKit 操作新版 Mac 啟動器畫面，接上實際更新模組，模擬目前版號為 v1.0.50。從側欄點「檢查更新」取得正式版 v1.0.51，點「下載更新」從公開來源完整取回 270,467,259 位元組，SHA-256 一致並出現「安裝更新」。再以目前版號 v1.0.51 從「資料與備份」的版本資訊按「檢查更新」，確認顯示目前已是最新正式版，未顯示下載及安裝按鈕。本項未在 Windows 呼叫 Mac 隔離標記、掛載或安裝。舊版主程式本身沒有更新按鈕。

## 八份合成備份校驗

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `2f1742ec2a2e4c831103f577d8d16f8b58c9b04fdbd04abf93e3735817fffdad` |
| Windows → Mac | 新北 | Pad | `f3d19ef0244e6e8f73a1f8fe3ee062305e8eb8e42fe8513414f9d2aca772051c` |
| Windows → Mac | Google | Server | `1808a3dba37248d1a1355978583930c02b99f41eb982042b57702b8a4bbc818b` |
| Windows → Mac | Google | Pad | `1b2ae122a72f4d6a63a46b1e6176d2650d65772327864ac511a1a730c45c4a91` |
| Mac → Windows | 新北 | Server | `5ab4b40b61fa1fe07a3d2b5317dd0e45b04003ba1607b3a709efc90c63b80a67` |
| Mac → Windows | 新北 | Pad | `bcc949f8f9f2075b6d47e4250c818da06a65edc152b40db2a80e1236bedff481` |
| Mac → Windows | Google | Server | `41e8965a27c225c60f98b9ae518959bd0fabcc26b755bd82a522bd7fd5c87ac3` |
| Mac → Windows | Google | Pad | `206580ae53e4c8b96fb85ab261c30832e88fe0659b4790496c231025684c53ac` |

逐一比對兩端紀錄並還原。核對貼文、附件、授課權與目的主機網址，損毀、取消、身分不符及格式混用時不覆寫。Google 整機備份驗證使用相同合成主機識別碼，若更換主機導致身分不同，請以單板副本移轉。未使用正式教室或真人資料。

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 確認舊版手動更新至 v1.0.51 後保留網址與資料。後續新版實測確認安裝、Finder 交付、拖移替換與重新開啟。
- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 在兩種架構以實際教師操作完整驗收原 IP 跨網段邀請與專屬網址。分別設定 Safari、Chrome 為預設，核對兩個開啟按鈕、指定瀏覽器及已開啟或未啟動時的行為，確認進入同一教室。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] 另行完成 Developer ID 簽章、Apple 公證及下載後首次啟動驗證。v1.0.51 依本版例外發行，未完成這些項目。
