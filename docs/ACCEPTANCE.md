# MyPad macOS 免啟用碼版 v1.0.53 驗收紀錄

**安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋，請停止安裝並保留提示，請勿停用防護。

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [建置紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080) · [建置提交](https://github.com/coollinyoung/mac-mypad/tree/ef02946dbe48961ba43c341375cf627421695a93) · [v1.0.52 歷史驗收](https://github.com/coollinyoung/mac-mypad/blob/b8f1b8739391588a2c282187a3da5ba5f36cc677/docs/ACCEPTANCE.md)

## MAC-03　Let’s Encrypt 公開憑證與專屬網址

- Mac 教室固定使用專屬網址。啟動器不再提供原 IP 同網段、原 IP 跨網段邀請、根憑證安裝或 MDM 描述檔。測試舊偏好、舊指令、未同意、無合格網卡、申請失敗、重新偵測及重新啟動。原教室身分、專屬名稱和教材保留，舊 IP 連結停止提供服務。
- 隔離 DNS 與模擬 ACME 測試涵蓋快取、續期、驗證後換證、失敗及過期拒絕。正式驗證路徑只接受符合專屬名稱、私鑰、有效期、簽發組織及公開信任鏈的憑證，拒絕測試 CA。暫時 CA 僅供隔離測試，未改系統信任。沒有向正式服務新增 DNS 或簽發真實憑證。
- 以專屬名稱進入隔離 HTTPS 看板，換取班級通行證，讀取登入頁成功。無主機名稱、錯誤名稱及直接 IP 入口均拒絕，已有通行證也無法改走 IP。本機開發測試發現 TLS 1.2 續用票證時主機名稱可能遺失，第二次連線收到 403。修正後每條新連線重新核對名稱，TLS 1.2 與 1.3 各連續兩次取得 200。WebKit 測試切換網卡後專屬名稱相同、當次邀請更新、QR 解碼與剪貼簿一致。
- 使用者曾回報舊版改用專屬網址後，Safari 可無警告開啟登入頁。新版實機測試另列 MAC-08。

## 軟體更新與安全停板

啟動器左側「軟體更新」→「檢查更新」，或「資料與備份」→「版本資訊」→「檢查更新」。新版可下載、取消、核對 SHA-256 及在 Finder 定位。檢查與下載期間繼續授課。確認「安裝更新」後再次核對檔案與磁碟映像，安全停止看板，開啟 DMG 並退出。由教師將 MyPad 拖入「應用程式」，保留原使用者、資料目錄、網址和鑰匙圈。v1.0.50 及更早的 Mac 版必須先手動安裝這次更新。

- 兩種 macOS 執行器都用新版更新模組模擬較舊版號，從公開來源偵測並下載當時的 v1.0.52，通過 SHA-256、隔離標記及 hdiutil 映像驗證。測試接收停板、開啟及退出要求，未替換執行器的應用程式。兩種架構均掛載 v1.0.53，點擊側欄並經 preload 與 IPC 核對版本，另以隔離教室實測停板和重啟。
- WebKit 在最小視窗 760 × 610 點擊兩個入口，驗證離線重試、下載、狀態與確認安裝。測試含拒絕非正式版號、非預期來源、錯誤檔名及雜湊、半途取消、下載後遭修改、備份忙碌與 Finder 開啟失敗。
- 封裝自測與桌面實際安裝分開驗收。教師電腦上從舊版拖移替換、重開機及校內登入仍待實測。

## 開啟我的看板

WebKit 另測兩個開啟按鈕、專屬名稱、過期拒絕、完整邀請及失敗重試。Mac 執行器使用系統開啟指令，分別叫用預設瀏覽器、Safari 和 Google Chrome，並檢查本機測試頁的 HTTP 請求。Chrome 先以執行器專用的暫存設定檔啟動，驗證已開啟的 Chrome 可接收連結。產品不會代為完成瀏覽器首次設定。教室使用 HTTPS，另以隔離主機測試。校內實機與成人教師真人登入仍待確認。

| 執行器 | 系統預設 | Safari | Chrome |
|---|---|---|---|
| Apple Silicon | 收到請求 | 收到請求 | 收到請求 |
| Intel | 收到請求 | 收到請求 | 收到請求 |

## GitHub Actions

| 作業 | 驗收結果 |
|---|---|
| [windows-source · 159624840521](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080/job/159624840521) | 唯讀 Windows v1.0.49 基準，12 項測試通過，匯出四份合成備份。 |
| [mac · 159625490019](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080/job/159625490019) | macOS 15 Apple Silicon，26 項 Mac 測試、35 項相容測試、25 次 iPhone WebKit 模擬通過，還原 Windows 並匯出四份 Mac 備份，建置及驗證通用 DMG。 |
| [windows-restore · 159628596437](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080/job/159628596437) | Windows 隔離還原 Mac 備份，核對整機與單板格式及權限。 |
| [intel · 159628596471](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080/job/159628596471) | macOS 15 Intel，下載同一個通用 DMG，核對 SHA-256、掛載、啟動與備份還原。 |

四項工作均成功。iPhone SE、13 Mini、15、15 Pro Max、15 橫向各五次。35 項相容測試中有一項使用上游 Windows 網卡及 MDM 介面作基準，Mac 專屬介面另由 WebKit 測試。本機 Windows 工作站另以 Mac 組裝模組跑完 26 項專案測試、35 項相容性測試、25 次 iPhone 模擬及 25 項看板測試，涵蓋 Google 與新北教師模擬登入、iPad Mini、iPad Pro 11 橫向及 QR 導向。各組測試範圍有重疊。

## 安裝檔完整性

| 檔案 | SHA-256 |
|---|---|
| [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.53/MyPad-macOS-1.0.53-universal.dmg)（270,464,044 位元組） | `7984563db5a05759b1a772a6f2b112402d722406f8958c2735b9cb0184d65bb7` |
| [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.53/MyPad-macOS-1.0.53-universal.dmg.sha256)（99 位元組） | `16ef7f7dc20fd7a5d30f27c10d5824c8b55063655ff85532515a2f4ef06d7018` |
| [Actions 外層 ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51641437080/artifacts/17790559961)（限期保存） | `f90bc5902de7251fdcb6a52f84e04f4f677e06cc60c1476aac7f2119a9c341ec` |

兩種架構均完成 hdiutil 驗證、唯讀掛載、codesign 深度完整性檢查、版號及內附說明核對。主程式、Electron Framework 和四個 Helper 均含 arm64 及 x86_64。從映像內的 App 啟動隔離教室，經 preload 及 IPC 核對應交付的網址，外部呼叫由自測接收。另驗證 HTTPS、QR、教師認領前狀態、ZIP 還原、SQLite 完整性及主機重啟後原網址與資料目錄。未進行整台電腦重開機。

## 公開下載及線上更新驗收

2026-12-25 02:23:09（臺灣時間）正式發布 [v1.0.53](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.53)，Release ID 496469389，標籤提交 [`4fa0f3c34f24201fe001b7dbdfa57968477aaf54`](https://github.com/coollinyoung/mac-mypad/tree/4fa0f3c34f24201fe001b7dbdfa57968477aaf54)。標籤與原始建置提交只差 README 及驗收紀錄。保留原 DMG，未重新封裝。

- 2026-12-25 02:23:49（臺灣時間）匿名回讀專案頁、指定版本、[Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) 及公開 API，確認正式版、安裝限制與校驗值。兩條下載路徑的磁碟映像和校驗檔均完整讀取。固定版號與 Latest 的 DMG 各 270,464,044 位元組，均與 Actions 原檔的 SHA-256 相符。兩份校驗檔各 99 位元組，內容、檔名與 SHA-256 均相同。v1.0.49 至 v1.0.52 的 Release 與附件識別碼、網址、大小及雜湊未變。
- 2026-12-25 02:23:49（臺灣時間）在隔離 WebKit 操作 v1.0.52 啟動器的「軟體更新」→「檢查更新」→「下載更新」。舊版更新模組偵測到 v1.0.53，完整下載至 100%，核對 SHA-256 通過，顯示「安裝更新」。用 v1.0.53 的「資料與備份」→「版本資訊」檢查，同版顯示「目前已是最新正式版」，沒有重複下載或安裝入口。
- 此次使用 Windows 工作站上的 WebKit、實際版本的介面與更新模組，以及公開網路。測試替代 Electron 通訊與系統隔離標記，未按安裝、停止正式教室或改動使用者電腦。macOS 的隔離標記及磁碟映像驗證另由兩種 Actions 執行器測試。實體 Mac 的 Finder 替換與校內登入仍待驗收。

## 八份合成備份校驗

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `d5397676fca2720ed03d33720eb616b007477f108dbe26c8939e90e0dd6058f0` |
| Windows → Mac | 新北 | Pad | `33b1abecd88978a0ed746e9caf9215678a4080879ab1676aac21ab4ffa26b52f` |
| Windows → Mac | Google | Server | `06c6fedcb5b137bd740f36eb793cef5326827e3ffcff888041b30ed2e56758fa` |
| Windows → Mac | Google | Pad | `7af941b2e325d66c0c4dc465ec6141623f15f8da19b78652c913eb5f562f1c71` |
| Mac → Windows | 新北 | Server | `4e94b0f72746c6124470d65dd2c7529a35b32fb52ea913bc10debcaad530262b` |
| Mac → Windows | 新北 | Pad | `0cd2676cecc1e607f7b10b595138ad46ad4bdd1c7814edb5d89e653968f1c1a4` |
| Mac → Windows | Google | Server | `4868a5db04aa5d93c1331e9cdbe6a98e15ebcb157ca24373f2e15510b2eed972` |
| Mac → Windows | Google | Pad | `d8056427b7ed45c8e3bda62cf35a97d1bda1ee9773813ddaaffae5ae54e4e91a` |

逐一比對兩端紀錄並還原。本機另下載本次 Actions 的兩個合成資料封存檔，核對 8 份 ZIP 的 SHA-256 和內部完整性。核對貼文、附件、授課權與目的主機網址，損毀、取消、身分不符及格式混用時不覆寫。Google 整機備份驗證使用相同合成主機識別碼，若更換主機導致身分不同，請以單板副本移轉。未使用正式教室或真人資料。

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 從 v1.0.52 透過更新按鈕更新至 v1.0.53，從 v1.0.50 及更早版手動更新，核對安裝確認、Finder 交付、拖移替換、重開、網址與資料。
- [ ] 在實體 Mac 驗證舊 IP 偏好轉為專屬網址、首次同意、未同意時禁止申請、續用原專屬網址及重啟換碼。遇憑證警告停止登入。
- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 在兩種架構以實際教師操作完整驗收專屬網址在同網段及可互通跨網段的邀請。分別設定 Safari、Chrome 為預設，核對兩個開啟按鈕、指定瀏覽器及已開啟或未啟動時的行為，確認進入同一教室。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] Developer ID 簽章、Apple 公證及其首次啟動驗證暫緩。v1.0.53 依本版例外發行，未完成這些項目。
