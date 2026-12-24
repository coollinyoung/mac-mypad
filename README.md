# MyPad macOS 免啟用碼版 v1.0.50

> [!WARNING]
> **安裝限制｜未經 Apple 公證。** 本版只有 ad hoc 測試簽章，未使用 Developer ID。macOS 門禁（Gatekeeper）或學校 MDM 可能阻擋首次開啟。若遭阻擋，請停止安裝並保留提示，勿停用系統防護。校內實機驗收仍待完成。[Apple 安裝安全說明](https://support.apple.com/zh-tw/102445)

[正式版下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.50) · [通用安裝檔 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.50/MyPad-macOS-1.0.50-universal.dmg) · [SHA-256 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.50/MyPad-macOS-1.0.50-universal.dmg.sha256)

[需求與驗收條件](docs/SDD.md) · [測試紀錄與待驗清單](docs/ACCEPTANCE.md) · [GitHub Actions](https://github.com/coollinyoung/mac-mypad/actions/workflows/mac.yml)

這是獨立的 macOS 教師主機。教師在 Mac 開啟教室，師生從瀏覽器登入，教材保存在教師的 Mac。使用 [Windows 免啟用碼版 v1.0.49](https://github.com/coollinyoung/cloudlogin-mypad/tree/5d3704f7c862cd5fb40ef415528fca5d57dac45b) 的看板與備份格式。其他版本與共用登入服務維持原狀。

## 下載與安裝

1. Apple Silicon 與 Intel Mac 共用同一份通用安裝檔。最低建置設定為 macOS 13，兩種架構均在 macOS 15 執行器驗收。下載上方 DMG 和校驗檔，放在同一個資料夾。
2. 在該資料夾開啟「終端機」執行以下指令。應顯示 `OK`。若檔名或雜湊不符，請停止安裝。

```sh
shasum -a 256 -c MyPad-macOS-1.0.50-universal.dmg.sha256
```

DMG 共 270,432,231 位元組，SHA-256 為 `f724ce022d88c6120acda3e445102aa153cd7accfa330be489dadbfcb6e098be`。

3. **從 v1.0.49 更新**時，先在「資料與備份」匯出完整 ZIP，停止看板並退出舊版。保留原應用程式副本。開啟新 DMG，將 MyPad 拖到「應用程式」，使用原 Mac 使用者帳戶開啟。請保留原資料目錄及鑰匙圈，無須重設教室或匯入備份。這版須手動更新。
4. 確認側欄顯示 v1.0.50，再檢查看板、附件及原教室網址。即使網址相同，重啟後仍須使用當次邀請。舊版保留在 [v1.0.49 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49)。

## 開啟我的看板

本版修正原 IP 模式下，Mac 尚未確認信任時，按鈕在瀏覽器開啟前就中止的問題。

- 選「啟動並開啟我的看板」。看板運作中可按「開啟我的看板」，由預設瀏覽器開啟當次完整網址。
- 若瀏覽器沒出現，展開「選擇瀏覽器」，按「用 Safari 開啟」或「用 Google Chrome 開啟」。請選已安裝且校方允許的瀏覽器。首次使用時，請先自行開啟瀏覽器完成首次設定後再試。
- 「啟動並產生 QR Code」只啟動主機。「核對 Mac 信任」只讀取信任狀態，不會安裝憑證或開啟瀏覽器。
- 原 IP 模式下，若未能確認系統信任，MyPad 會用本次教室的 CA 再核對 HTTPS 服務。瀏覽器仍會自行驗證憑證。**若看到安全警告，請停止登入**，依下方步驟使用專屬網址，或依校方規定核對憑證。

## 教師啟動與 iPad 連線

1. 初次驗收請使用測試網路和隔離教室。依學校政策允許區域網路和傳入連線。在「教學空間」選擇可用的 Wi-Fi 或有線網卡。iPad 需要能連到教師主機的 TCP 8943。
2. 選「專屬網址 · iPad 免裝憑證」。閱讀並同意畫面上的條款後再啟動。系統會透過既有登入服務分配 `mypad.dns.army` 下的專屬子網域。隨機名稱與選定的內網 IP 會寫入公開 DNS。教師無須在本機輸入 dynv6 Token。
3. MyPad 以 DNS-01 驗證網域，向 Let's Encrypt 申請公開憑證。首次使用請等候 DNS 及 HTTPS 核對完成。若校網攔截指向私人 IP 的 DNS 回應、禁止設備互通或阻擋連接埠，請停止並記錄原因。專屬網址仍需要可達的內網路徑。
4. **教師先在主機登入**。全新教室的第一個成功登入者會取得授課教師身分。確認「我的看板」及角色，再請測試者掃本次 QR，以 Safari 一般分頁登入。跨網段使用當次邀請。請勿公開 QR 或連結。若出現憑證警告，請停止。
5. 下課按「停止看板」。同一台 Mac 使用同一個使用者帳戶重新開啟時，保留原主機與教材。當次邀請會失效，重開後請重新掃碼。啟動時檢查憑證，運作期間通常每 12 小時再檢查，接近到期時自動續期。關閉程式期間不會在背景簽發。

## Windows 與 Mac 雙向移轉

請只使用合成資料與隔離教室。移轉前先分別備份來源及目的教室。**切勿把 Windows 的應用程式資料目錄、登入狀態、私鑰或憑證檔直接覆蓋到另一台主機。**

| 想移轉的內容 | 從來源主機匯出 | 在目的主機操作 |
|---|---|---|
| 完整教室 | 啟動器「資料與備份」→「匯出完整備份 ZIP」，位於 `MyPad/Server` | 原擁有者識別碼相符時，在啟動器選「匯入備份 ZIP」，核對統計再確認。原教室另外保留，還原後重新登入。 |
| 單一看板 | 看板齒輪「看板資料」→「備份看板」，位於 `MyPad/Pad` | 選「匯入看板」載入單板 ZIP，建立新副本，原有看板保留。 |
| Google 帳號換新主機 | 由原教師匯出有權移轉的單一看板 | 用單板流程匯入。Google 識別碼隨主機改變，即使信箱相同也不能整機覆寫。 |

原教室以新北市教育帳號認領時，請用同一個新北帳號認領新的測試教室。系統核對的是實際擁有者識別碼。若原新北帳號曾綁定另一個身分，請先確認識別碼相符，遇到拒絕時使用單板流程。

整機可輸入班級前綴，例如 `612-MyPad-YYYYMMDD-1.zip`，單板為 `看板名稱-YYYYMMDD-1.zip`。兩者按臺灣日期累加編號，不覆寫舊檔。請將 ZIP 保存在受保護的位置。本次採本機 ZIP，未附 Google Drive 桌面 OAuth 設定。Google 帳號登入沿用既有共用登入服務。

**網址與資料**　Mac 資料根目錄為 `~/Library/Application Support/tw.mypad.mac.pilot/`。備份還原保留目的主機的連線設定。Windows 端原網址與資料不動。新 Mac 取得獨立名稱，沒有自動接管原機 DNS 的功能。更換設備不會讓舊邀請或登入工作階段在新機生效。

## 維護與重建

工作流程只讀取原始碼，在每台執行器的獨立目錄重建。採用固定提交與上游鎖檔，僅在暫存副本修正兩個失效的套件下載位置，仍由 npm 驗證原 SHA-512。桌面啟動器適配放在 [tools/stage.mjs](tools/stage.mjs)，瀏覽器交付邏輯放在 [src/launcher.mjs](src/launcher.mjs)，網路與信任檢查放在 [src](src)。未包含正式資料或任何私人設定。

重建請使用 Actions 的 **Run workflow**。若需本機重現，請使用全新工作目錄及 Node.js 24，依序執行 `npm run bootstrap`、`npm run stage`、`node .work/upstream/node_modules/playwright/cli.js install webkit` 和 `npm test`。通用 DMG 在 Apple Silicon Mac 執行 `npm run build:mac`，Intel 執行器下載相同檔案後執行 `node tools/build.mjs --verify-only`。完整雙向交換與 WebKit 流程見 [建置設定](.github/workflows/mac.yml)。

MyPad 著作權及原授權條件維持不變。
