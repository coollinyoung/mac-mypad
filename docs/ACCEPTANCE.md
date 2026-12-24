# MyPad macOS 免啟用碼版 v1.0.52 驗收紀錄

**安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋，請停止安裝並保留提示，請勿停用防護。

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [建置紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452) · [建置提交](https://github.com/coollinyoung/mac-mypad/tree/e4e306492964fc295e128868bc245baa33f584a7) · [v1.0.51 歷史驗收](https://github.com/coollinyoung/mac-mypad/blob/ed20314fbef56d60d08a64d7b288196c40cc124b/docs/ACCEPTANCE.md)

## MAC-02　Safari 網站憑證信任與改用專屬網址

- 使用者回報同一部 Mac 使用原 IP 時，Chrome 可以開啟看板，Safari 已接到班級網址但顯示連線中斷。另開 Safari 私密視窗讀取 HTTPS 的 `/health` 時出現憑證或私人連線警告。改選「專屬網址 · iPad 免裝憑證」後，使用者確認 Safari 可以無警告顯示登入頁。這次僅確認登入前畫面，未收集網址、帳密或邀請。Mac 架構、系統版本及 App 版號未獨立核對。
- 上述操作發生在本次修正前。v1.0.52 在原 IP 模式核對本次教室 CA、網站憑證、有效期限、簽發關係及所選 IP。再由 macOS 依 SSL 伺服器政策檢查網站憑證。Apple Silicon 執行器以合成憑證分別測試系統未信任及只供該次驗證指令使用的臨時信任根。未更動系統信任，正式流程不加入臨時信任根。
- WebKit 操作「改用專屬網址」，驗證取消時教室仍運作，確認後才停板、重查網卡及預選模式。首次同意、手動啟動與交給 Safari 分開驗證，不修改正式 DNS。網卡改變時重新選擇。兩種架構從 DMG 啟動，檢查捷徑與提示的連接及顯示條件。
- 原 IP 的 HTTPS 自我檢查、瀏覽器收到連結、Safari 信任及教師登入後看到看板各自驗收。下方的 HTTP 測試只證明瀏覽器收到連結。

## 軟體更新與安全停板

啟動器左側「軟體更新」→「檢查更新」，或「資料與備份」→「版本資訊」→「檢查更新」。新版可下載、取消、核對 SHA-256 及在 Finder 定位。檢查與下載期間繼續授課。確認「安裝更新」後再次核對檔案與磁碟映像，安全停止看板，開啟 DMG 並退出。由教師將 MyPad 拖入「應用程式」，保留原使用者、資料目錄、網址和鑰匙圈。v1.0.50 及更早的 Mac 版必須先手動安裝這次更新。

- 兩種 macOS 執行器都用新版更新模組模擬較舊版號，從公開來源偵測並下載當時的 v1.0.51，通過 SHA-256、隔離標記及 hdiutil 映像驗證。測試接收停板、開啟及退出要求，未替換執行器的應用程式。兩種架構均掛載 v1.0.52，點擊側欄並經 preload 與 IPC 核對版本，另以隔離教室實測停板和重啟。
- WebKit 在最小視窗 760 × 610 點擊兩個入口，驗證離線重試、下載、狀態與確認安裝。測試含拒絕非正式版號、非預期來源、錯誤檔名及雜湊、半途取消、下載後遭修改、備份忙碌與 Finder 開啟失敗。
- 封裝自測與桌面實際安裝分開驗收。教師電腦上從舊版拖移替換、重開機及校內登入仍待實測。

## 開啟我的看板

WebKit 另測兩個開啟按鈕、原 IP 未受信任時再次核對教室 CA、完整邀請及失敗重試。Mac 執行器使用系統開啟指令，分別叫用預設瀏覽器、Safari 和 Google Chrome，並檢查本機測試頁的 HTTP 請求。Chrome 先以執行器專用的暫存設定檔啟動，驗證已開啟的 Chrome 可接收連結。產品不會代為完成瀏覽器首次設定。教室使用 HTTPS，另以隔離主機測試。校內實機與成人教師真人登入仍待確認。

| 執行器 | 系統預設 | Safari | Chrome |
|---|---|---|---|
| Apple Silicon | 收到請求 | 收到請求 | 收到請求 |
| Intel | 收到請求 | 收到請求 | 收到請求 |

## GitHub Actions

| 作業 | 驗收結果 |
|---|---|
| [windows-source · 159600505588](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452/job/159600505588) | 唯讀 Windows v1.0.49 基準，12 項測試通過，匯出四份合成備份。 |
| [mac · 159601003148](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452/job/159601003148) | macOS 15 Apple Silicon，22 項 Mac 測試、35 項相容測試、25 次 iPhone WebKit 模擬通過，還原 Windows 並匯出四份 Mac 備份，建置及驗證通用 DMG。 |
| [windows-restore · 159604062761](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452/job/159604062761) | Windows 隔離還原 Mac 備份，核對整機與單板格式及權限。 |
| [intel · 159604062723](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452/job/159604062723) | macOS 15 Intel，下載同一個通用 DMG，核對 SHA-256、掛載、啟動與備份還原。 |

本次 Actions 無失敗或跳過。iPhone SE、13 Mini、15、15 Pro Max、15 橫向各五次。本機 Windows 工作站另以 Mac 組裝模組執行 25 項看板測試，首輪 24 項通過，教師 Drive 入口案例在登出後等待登入畫面逾時。相同程式及測試單獨重跑該項 3 次通過，整組重跑 25 項全數通過。尚未確認第一次逾時的原因。測試涵蓋 Google 與新北教師模擬登入、iPad Mini、iPad Pro 11 橫向及 QR 導向。各組範圍有重疊。

## 安裝檔完整性

| 檔案 | SHA-256 |
|---|---|
| [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.52/MyPad-macOS-1.0.52-universal.dmg)（270,450,498 位元組） | `914c0510c5c5b865a082850f420b8ab23a12c21c717886adf4d21fb1ad5015a5` |
| [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.52/MyPad-macOS-1.0.52-universal.dmg.sha256)（99 位元組） | `ac8e93530857b9c487d162f8d7ba9ec79d25e4ed3503d1a45453142057727234` |
| [Actions 外層 ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51634140452/artifacts/17788696195)（限期保存） | `17c5a3771a801b055c957656f5afcfb8658aa769a15fa28478c11825d2f09994` |

兩種架構均完成 hdiutil 驗證、唯讀掛載、codesign 深度完整性檢查、版號及內附說明核對。主程式、Electron Framework 和四個 Helper 均含 arm64 及 x86_64。從映像內的 App 啟動隔離教室，經 preload 及 IPC 核對應交付的網址，外部呼叫由自測接收。另驗證 HTTPS、QR、教師認領前狀態、ZIP 還原、SQLite 完整性及主機重啟後原網址與資料目錄。未進行整台電腦重開機。

## 公開下載及線上更新驗收

2026-12-25 01:36:19（臺灣時間）正式發布 [v1.0.52](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.52)，Release ID 496423395，標籤提交 [`5c813de056b5a6a416f972344661f9046534f4c4`](https://github.com/coollinyoung/mac-mypad/tree/5c813de056b5a6a416f972344661f9046534f4c4)。相較建置提交只更新 README 與驗收紀錄。發布時列為 Latest，非草稿、非預發行。

2026-12-25 01:38:26（臺灣時間）完成匿名回讀。專案首頁、固定版號與 [Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) 頁面均為 HTTP 200，已核對未公證警語與 SHA-256。固定版號（HTTP 200）和 Latest（HTTP 200）分別完整下載 270,450,498 位元組。兩份 DMG 實算 SHA-256 均符合 Actions、本機原檔和各自的校驗檔。兩份校驗檔均為 HTTP 200，檔名、檔案內容及雜湊一致。v1.0.49、v1.0.50、v1.0.51 的發行識別碼、附件識別碼、網址、大小及雜湊與發布前相同。

2026-12-25 01:36:50（臺灣時間）使用 Windows 工作站的隔離 WebKit 載入由 v1.0.51 原始碼組裝的 Mac 啟動器畫面及更新模組。透過測試介面連接實際更新程式，從「軟體更新」按「檢查更新」找到 v1.0.52，再按「下載更新」。從公開網址取得 270,450,498 位元組，核對 SHA-256，確認出現「安裝更新」。另從 v1.0.52「資料與備份」→「版本資訊」檢查，顯示已是最新版，沒有下載或安裝按鈕。此項使用模擬的隔離標記，未在 Windows 執行 Mac 掛載、Finder 替換或安裝。

## 八份合成備份校驗

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `4ab49c56e31e81015e1fd56d852260627e0a01d755fbeaaf822b4db4a61de227` |
| Windows → Mac | 新北 | Pad | `a7cec3fa11f2192875eb01c02e5ce21eed1ef3d62834f6703762eefc9fb5684a` |
| Windows → Mac | Google | Server | `361e86fb13dd8dd2bb23d9292fffa28c1210bab238eae36afb9dab43d8e912ad` |
| Windows → Mac | Google | Pad | `cfdf2c14d8148f38eb2bde4c16684ca86926bbca4369e063b8a9d85dd975e524` |
| Mac → Windows | 新北 | Server | `119ca85e6f204b79ac2b81f20a92b053cdacbf204ce46a83e5bcd752f8039347` |
| Mac → Windows | 新北 | Pad | `1e47b3f47121c8f602e26cd007c750f5ff458ac3430f816946ff8cbb035370e3` |
| Mac → Windows | Google | Server | `3e0ffe2d57247eec20b660d62c018304b74cecea2c8728e27d2bf516d3f53f47` |
| Mac → Windows | Google | Pad | `cb6779cac2e975a55b9b98e8e228b59da0098a960eb2f7d0e0660634a1ed8a77` |

逐一比對兩端紀錄並還原。核對貼文、附件、授課權與目的主機網址，損毀、取消、身分不符及格式混用時不覆寫。Google 整機備份驗證使用相同合成主機識別碼，若更換主機導致身分不同，請以單板副本移轉。未使用正式教室或真人資料。

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 從 v1.0.51 透過更新按鈕更新至 v1.0.52，從更早版手動更新，核對安裝確認、Finder 交付、拖移替換、重開、網址與資料。
- [ ] 在 Mac 實體主機核對原 IP 信任、Safari 連線，以及「改用專屬網址」的取消、確認停板、重新啟動與新邀請。遇憑證警告停止登入。
- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 在兩種架構以實際教師操作完整驗收原 IP 跨網段邀請與專屬網址。分別設定 Safari、Chrome 為預設，核對兩個開啟按鈕、指定瀏覽器及已開啟或未啟動時的行為，確認進入同一教室。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] 另行完成 Developer ID 簽章、Apple 公證及下載後首次啟動驗證。v1.0.52 依本版例外發行，未完成這些項目。
