# MyPad macOS 免啟用碼版 v1.0.50 驗收紀錄

**安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋，請停止安裝並保留提示，請勿停用防護。

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [建置紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902) · [建置提交](https://github.com/coollinyoung/mac-mypad/tree/d4c27c18e213e2debc0c77c880ae9ebebe6d2e45) · [v1.0.49 歷史驗收](https://github.com/coollinyoung/mac-mypad/blob/78726cff1b272bd3b2dcbda2c0ca15a90767c6d9/docs/ACCEPTANCE.md)

## 啟動程式修正

原 IP 模式下，舊版在系統未確認信任時中止開板。新版會用本次教室 CA 再核對 HTTPS 服務，核對成功才將當次完整網址交給預設瀏覽器。預設呼叫失敗時使用 macOS 原生方式重試。教師也可直接選 Safari 或 Google Chrome。「核對 Mac 信任」只顯示狀態。若瀏覽器出現安全警告，請停止登入。

- WebKit 操作兩個開啟按鈕、指定瀏覽器、失敗後重試、只產生 QR、只核對信任、看板備份與匯入。驗證首次教師登入前隱藏學生 QR 和連結。隔離主機實際交換班級邀請並取回包含登入區的首頁。
- 以主機當次網址為準，拒絕其他 CA、錯誤來源、過期憑證、過期連線及任意啟動參數。保留身分、資料目錄與原網址，未變更系統信任。
- Mac 執行器使用系統開啟指令，分別叫用預設瀏覽器、Safari 和 Google Chrome，並檢查本機測試頁的 HTTP 請求。Chrome 先以執行器專用的暫存設定檔啟動，驗證已開啟的 Chrome 可接收連結。產品不會代為完成瀏覽器首次設定。教室使用 HTTPS，另以隔離主機測試。校內實機與成人教師真人登入仍待確認。

| 執行器 | 系統預設 | Safari | Chrome |
|---|---|---|---|
| Apple Silicon | 收到請求 | 收到請求 | 收到請求 |
| Intel | 收到請求 | 收到請求 | 收到請求 |

[首輪建置](https://github.com/coollinyoung/mac-mypad/actions/runs/51621405139)的兩個 Chrome 呼叫均在 8 秒時逾時，該安裝檔未發布。本次把原生呼叫等候上限調為 45 秒，並把三種方式實際連回測試頁列為兩種架構都須通過的條件。

## GitHub Actions

| 作業 | 驗收結果 |
|---|---|
| [windows-source · 159564649264](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902/job/159564649264) | 唯讀 Windows v1.0.49 基準，12 項測試通過，匯出四份合成備份。 |
| [mac · 159565259564](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902/job/159565259564) | macOS 15 Apple Silicon，12 項 Mac 測試、35 項相容測試、25 次 iPhone WebKit 模擬通過，還原 Windows 並匯出四份 Mac 備份，建置及驗證通用 DMG。 |
| [windows-restore · 159568841660](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902/job/159568841660) | Windows 隔離還原 Mac 備份，核對整機與單板格式及權限。 |
| [intel · 159568841684](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902/job/159568841684) | macOS 15 Intel，下載同一個通用 DMG，核對 SHA-256、掛載、啟動與備份還原。 |

本次 Actions 無失敗或跳過。iPhone SE、13 Mini、15、15 Pro Max、15 橫向各五次。本機 Windows 工作站另以 Mac 組裝模組執行 25 項看板測試，涵蓋 Google 與新北教師模擬登入、iPad Mini、iPad Pro 11 橫向及 QR 導向。各組範圍有重疊。本機額外驗證曾有一次 Google Drive 教師與學生入口測試未通過。未改程式或測試條件，重跑整套 25 項及再單獨重測該項 4 次均通過。未能重現首次失敗，該項使用模擬授權。

## 安裝檔完整性

| 檔案 | SHA-256 |
|---|---|
| [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.50/MyPad-macOS-1.0.50-universal.dmg)（270,432,231 位元組） | `f724ce022d88c6120acda3e445102aa153cd7accfa330be489dadbfcb6e098be` |
| [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.50/MyPad-macOS-1.0.50-universal.dmg.sha256)（99 位元組） | `c974d86566d75d64490d62c0771b27381d1edb3bde3be66730ce57cfceb1995b` |
| [Actions 外層 ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51623422902/artifacts/17784165848)（限期保存） | `93df766f5e2766f536a6881072e9cd990d28c96485cd83fc23630ae5fe653f8a` |

兩種架構均完成 hdiutil 驗證、唯讀掛載、codesign 深度完整性檢查、版號及內附說明核對。主程式、Electron Framework 和四個 Helper 均含 arm64 及 x86_64。從映像內的 App 啟動隔離教室，經 preload 及 IPC 核對應交付的網址，外部呼叫由自測接收。另驗證 HTTPS、QR、教師認領前狀態、ZIP 還原、SQLite 完整性及主機重啟後原網址與資料目錄。未進行整台電腦重開機。

## 公開下載驗收

2026-12-25 00:29:52（臺灣時間）正式發布 [v1.0.50](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.50)，Release ID 496354719，標籤提交 [`92b81f819303071fe2dbc8721bde095d1251390e`](https://github.com/coollinyoung/mac-mypad/tree/92b81f819303071fe2dbc8721bde095d1251390e)。與建置提交相比只更新 README 與驗收紀錄。發布時為 Latest，非草稿、非預發行。

2026-12-25 00:30:29（臺灣時間）完成未登入公開回讀。專案首頁、固定版號與 [Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) 均回應 HTTP 200，確認安裝限制、附件及雜湊。固定版號 DMG 以 HTTP 200 完整讀取，Latest DMG 以 HTTP 200 完整讀取。每條路徑各取回 270,432,231 位元組並實算 SHA-256，均與同一路徑的公開校驗檔、Actions 及本機原檔相符。兩份校驗檔均回應 HTTP 200 且內容與檔名一致。另核對 v1.0.49 固定發布頁可開啟，標籤、兩個附件的識別碼、網址、大小與雜湊均維持原值。

## 八份合成備份校驗

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `ce455cf96ca220a523a3788e0da534869fa9e3176639e38fc4f2befc02f52b52` |
| Windows → Mac | 新北 | Pad | `68c0740b51d90e6ac81e68b504f2aa6be1e8c31db26aec3436873d5ecf023aa9` |
| Windows → Mac | Google | Server | `4adf8a8f6a42be8268d4bd2c72f4449fe315d7872be1f14dd17fb1d9a7566a5f` |
| Windows → Mac | Google | Pad | `1e9c291c6366abda026160c344826c4391ca086891f9a5505e00e8f2079c4751` |
| Mac → Windows | 新北 | Server | `6ba272092555228ad5a1219dfc68196ae7947c49b180e06c5aec7283b90c324f` |
| Mac → Windows | 新北 | Pad | `6ea84db376c0d472131e1bacde34976371f8249fb414227b352f4911e933ecb9` |
| Mac → Windows | Google | Server | `8c161d2557c616634dfe9ec19109ea22b3b6239b25ec6162bc3ee07a81193285` |
| Mac → Windows | Google | Pad | `7d4cfca988b315fc321c2fbae6becf8ef8b4131957035f645d561fc0bb7e4dc8` |

逐一比對兩端紀錄並還原。核對貼文、附件、授課權與目的主機網址，損毀、取消、身分不符及格式混用時不覆寫。Google 整機備份驗證使用相同合成主機識別碼，若更換主機導致身分不同，請以單板副本移轉。未使用正式教室或真人資料。

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 在兩種架構以實際教師操作完整驗收原 IP 跨網段邀請與專屬網址。分別設定 Safari、Chrome 為預設，核對兩個開啟按鈕、指定瀏覽器及已開啟或未啟動時的行為，確認進入同一教室。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] 另行完成 Developer ID 簽章、Apple 公證及下載後首次啟動驗證。v1.0.50 依本版例外發行，未完成這些項目。
