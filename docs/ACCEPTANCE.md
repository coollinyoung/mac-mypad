# MyPad macOS 免啟用碼版 v1.0.54 驗收紀錄

**安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋，請停止安裝並保留提示，請勿停用防護。

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [建置紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555) · [建置提交](https://github.com/coollinyoung/mac-mypad/tree/316e4fbf6e0ee9816b74a5f3fa9a07b0e28018d7) · [v1.0.53 歷史驗收](https://github.com/coollinyoung/mac-mypad/blob/0a0ff9df345224e104da17423dc488f01052d395/docs/ACCEPTANCE.md)

## MAC-02、MAC-03　雙網卡選擇

真實 IP（公網 IPv4）與虛擬 IP（私有 IPv4）均可使用。請選擇學生可連到的實體 Wi-Fi 或有線網卡。兩者沿用專屬網址及 Let’s Encrypt 公開憑證，無須重建教室。教材與帳號設定保留在教師 Mac。

公網可能從校外連到。請先核對學校規定與防火牆範圍，僅向班級提供當次邀請。每次以公網啟動時須確認同意，主機從所選 IPv4 直連共用登入服務。若網路轉換位址或代理使來源不符，請改選學生能連到的私有 IP。切換後請等候 DNS 生效，再掃當次新碼。

合成網卡測試涵蓋公網、私有、特殊及重複位址。驗證登記請求的來源綁定、拒絕轉址及無邀請的教室存取。實體 Mac 上的兩類網路與受管 iPad 仍待補驗。

## MAC-03　Let’s Encrypt 公開憑證與專屬網址

- Mac 教室固定使用專屬網址。啟動器不再提供原 IP 同網段、原 IP 跨網段邀請、根憑證安裝或 MDM 描述檔。測試舊偏好、舊指令、未同意、無合格網卡、申請失敗、重新偵測及重新啟動。原教室身分、專屬名稱和教材保留，舊 IP 連結停止提供服務。
- 隔離 DNS 與模擬 ACME 測試涵蓋快取、續期、驗證後換證、失敗及過期拒絕。正式驗證路徑只接受符合專屬名稱、私鑰、有效期、簽發組織及公開信任鏈的憑證，拒絕測試 CA。暫時 CA 僅供隔離測試，未改系統信任。沒有向正式服務新增 DNS 或簽發真實憑證。
- 以專屬名稱進入隔離 HTTPS 看板，換取班級通行證，讀取登入頁成功。無主機名稱、錯誤名稱及直接 IP 入口均拒絕，已有通行證也無法改走 IP。本機開發測試發現 TLS 1.2 續用票證時主機名稱可能遺失，第二次連線收到 403。修正後每條新連線重新核對名稱，TLS 1.2 與 1.3 各連續兩次取得 200。WebKit 測試切換網卡後專屬名稱相同、當次邀請更新、QR 解碼與剪貼簿一致。
- 使用者曾回報舊版改用專屬網址後，Safari 可無警告開啟登入頁。新版實機測試另列 MAC-08。

## 軟體更新與安全停板

啟動器左側「軟體更新」→「檢查更新」，或「資料與備份」→「版本資訊」→「檢查更新」。新版可下載、取消、核對 SHA-256 及在 Finder 定位。檢查與下載期間繼續授課。確認「安裝更新」後再次核對檔案與磁碟映像，安全停止看板，開啟 DMG 並退出。由教師將 MyPad 拖入「應用程式」，保留原使用者、資料目錄、網址和鑰匙圈。v1.0.50 及更早的 Mac 版必須先手動安裝這次更新。

- 兩種 macOS 執行器都用新版更新模組模擬較舊版號，從公開來源偵測並下載當時的 v1.0.53，通過 SHA-256、隔離標記及 hdiutil 映像驗證。測試接收停板、開啟及退出要求，未替換執行器的應用程式。兩種架構均掛載 v1.0.54，點擊側欄並經 preload 與 IPC 核對版本，另以隔離教室實測停板和重啟。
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
| [windows-source · 159915886100](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555/job/159915886100) | 唯讀 Windows v1.0.49 基準，12 項測試通過，匯出四份合成備份。 |
| [mac · 159916328993](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555/job/159916328993) | macOS 15 Apple Silicon，29 項 Mac 測試、35 項相容測試、25 次 iPhone WebKit 模擬通過，還原 Windows 並匯出四份 Mac 備份，建置及驗證通用 DMG。 |
| [windows-restore · 159919106813](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555/job/159919106813) | Windows 隔離還原 Mac 備份，核對整機與單板格式及權限。 |
| [intel · 159919106855](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555/job/159919106855) | macOS 15 Intel，下載同一個通用 DMG，核對 SHA-256、掛載、啟動與備份還原。 |

四項工作均成功。iPhone SE、13 Mini、15、15 Pro Max、15 橫向各五次。35 項相容測試中有一項使用上游 Windows 網卡及 MDM 介面作基準，Mac 專屬介面另由 WebKit 測試。本機另以隔離目錄核對 29 項 Mac 專案測試。各組測試範圍有重疊。

## 安裝檔完整性

| 檔案 | SHA-256 |
|---|---|
| [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.54/MyPad-macOS-1.0.54-universal.dmg)（270,460,031 位元組） | `a5e5d223328a99107727b4d8835a6af277992efdbcc8b1929a8dca415114190d` |
| [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.54/MyPad-macOS-1.0.54-universal.dmg.sha256)（99 位元組） | `71dd8ee4950b6cfa98daf34dcafdfc26d9f90fbe3872d19f9bca03a94cbd255e` |
| [Actions 外層 ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51729790555/artifacts/17826878305)（限期保存） | `66430c8ddc51872a297f4a0afd695317e3b380c9e3e43c4766c568e96e896a0d` |

兩種架構均完成 hdiutil 驗證、唯讀掛載、codesign 深度完整性檢查、版號及內附說明核對。主程式、Electron Framework 和四個 Helper 均含 arm64 及 x86_64。從映像內的 App 啟動隔離教室，經 preload 及 IPC 核對應交付的網址，外部呼叫由自測接收。另驗證 HTTPS、QR、教師認領前狀態、ZIP 還原、SQLite 完整性及主機重啟後原網址與資料目錄。未進行整台電腦重開機。

## 公開下載及線上更新驗收

2026-12-25 正式發布 [v1.0.54](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.54)，Release ID 496966811，標籤提交 [a07494f3365c8521733a21c51feb9b7b06c0131a](https://github.com/coollinyoung/mac-mypad/tree/a07494f3365c8521733a21c51feb9b7b06c0131a)。原始建置及標籤提交之間只有操作說明、SDD 與驗收文件異動，DMG 未重新封裝。

- 已匿名回讀專案頁、指定版號、[Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) 及 GitHub 公開 API。指定版號與 Latest 各下載一份通用 DMG 和一份校驗檔，共四次下載，內容大小與 SHA-256 皆與 Actions 產物一致。
- 在 Windows 隔離目錄執行 v1.0.53 原版 Mac 更新模組，偵測到 v1.0.54 並完成下載、SHA-256 及快取核對。v1.0.54 檢查後不重複提示。系統隔離標記由測試替身接收，未執行拖移安裝。兩種 macOS 架構的映像掛載與啟動另由 GitHub Actions 驗證。
- Windows 教師主機與 Mac 共用原登入服務，公網 A 紀錄要求來源與所選位址相符。兩種網路的校內真人登入及受管 iPad 仍待補測。

## 八份合成備份校驗

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `de9f07051916de690ea0bd5630ebe4d2d93ec13d2bd05b7347c2cf05675e421f` |
| Windows → Mac | 新北 | Pad | `4bf7d9fae6ca31eb3636d083a5685ee86d04824b36c6aa3a82639fe548c7f2e4` |
| Windows → Mac | Google | Server | `3f1f390a896451e4f7cdd63061b8febe78d4b29d137525b18a4cbf311495433f` |
| Windows → Mac | Google | Pad | `052ffa127d1f4cf77cca6c1cd2cdfa83e654be5eff71253d42747d166212f65f` |
| Mac → Windows | 新北 | Server | `63ad76d7c9d651c09612974699ef3b2113a0d906e20a9dbf8ad3116f6c542c23` |
| Mac → Windows | 新北 | Pad | `46288992f2bcc9152c91115fa7fe97f5dea8ae612a6a9f57f1b09d6c6785c517` |
| Mac → Windows | Google | Server | `c249468388b7d5c6262a3f60cbf3c5d23d55d4eeb08b046425a8bf80248e994a` |
| Mac → Windows | Google | Pad | `c81bb723a35dac760c4a003534110e3fe4e2d657a91f3348e2ceed7c09d3311a` |

逐一比對兩端紀錄並還原。本機另下載本次 Actions 的兩個合成資料封存檔，核對 8 份 ZIP 的 SHA-256 和內部完整性。核對貼文、附件、授課權與目的主機網址，損毀、取消、身分不符及格式混用時不覆寫。Google 整機備份驗證使用相同合成主機識別碼，若更換主機導致身分不同，請以單板副本移轉。未使用正式教室或真人資料。

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 從 v1.0.53 透過更新按鈕更新至 v1.0.54，從 v1.0.50 及更早版手動更新，核對安裝確認、Finder 交付、拖移替換、重開、網址與資料。
- [ ] 在實體 Mac 驗證舊 IP 偏好轉為專屬網址、首次同意、未同意時禁止申請、續用原專屬網址及重啟換碼。遇憑證警告停止登入。
- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 在兩種架構以實際教師操作完整驗收專屬網址在同網段及可互通跨網段的邀請。分別設定 Safari、Chrome 為預設，核對兩個開啟按鈕、指定瀏覽器及已開啟或未啟動時的行為，確認進入同一教室。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] Developer ID 簽章、Apple 公證及其首次啟動驗證暫緩。v1.0.54 依本版例外發行，未完成這些項目。
