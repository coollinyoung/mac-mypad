# MyPad macOS 免啟用碼版 v1.0.49

> [!WARNING]
> **安裝限制：未經 Apple 公證。** 本版只有 ad hoc 測試簽章，未使用 Developer ID。macOS 門禁（Gatekeeper）或學校 MDM 可能阻擋首次開啟。若遭阻擋，請停止安裝並保留提示，勿停用系統防護。校內實機驗收仍待完成。[Apple 安裝安全說明](https://support.apple.com/zh-tw/102445)

[正式版下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49) · [通用安裝檔 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.49/MyPad-macOS-1.0.49-pilot-universal.dmg) · [SHA-256 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.49/MyPad-macOS-1.0.49-pilot-universal.dmg.sha256)

[需求與驗收條件](docs/SDD.md) · [測試紀錄與待驗清單](docs/ACCEPTANCE.md) · [GitHub Actions](https://github.com/coollinyoung/mac-mypad/actions/workflows/mac.yml)

這是獨立的 macOS 教師主機。教師在 Mac 開啟教室，師生從瀏覽器登入，教材保存在教師的 Mac。使用 [Windows 免啟用碼版 v1.0.49](https://github.com/coollinyoung/cloudlogin-mypad/tree/5d3704f7c862cd5fb40ef415528fca5d57dac45b) 的看板與備份格式。其他版本與共用登入服務維持原狀。

## 下載與安裝

1. 從上方連結下載 DMG 和校驗檔，放在同一個資料夾。Apple Silicon 和 Intel Mac 共用一份 DMG。最低建置設定為 macOS 13，自動驗收使用 macOS 15。
2. 在此資料夾開啟「終端機」，執行下列指令。確認顯示 `OK` 後再開啟 DMG，把 MyPad 拖進「應用程式」。若已有同名程式，請先備份並保留原程式。
3. 本次正式發布沿用已核對的原始安裝檔，檔名和介面保留「Pilot／試辦」字樣。請先用隔離教室測試。目前沒有線上更新功能。

DMG 共 270,432,078 位元組，SHA-256 為 `32de6ac15865c6756b7f197f5685e7b5ba633073010a0a754f2c4ea4a53318fc`。

```sh
shasum -a 256 -c MyPad-macOS-1.0.49-pilot-universal.dmg.sha256
```

## 教師啟動與 iPad 連線

1. 先使用測試網路與全新教室。依學校政策允許區域網路和傳入連線。在「教學空間」選擇可用的 Wi-Fi 或有線網卡。iPad 需要能連到教師主機的 TCP 8943。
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

工作流程只讀取原始碼，在每台執行器的獨立目錄重建。採用固定提交與上游鎖檔，僅在暫存副本修正兩個失效的套件下載位置，仍由 npm 驗證原 SHA-512。桌面啟動器適配放在 [tools/stage.mjs](tools/stage.mjs)，Mac 網路與信任檢查放在 [src](src)。未包含正式資料或任何私人設定。

重建請使用 Actions 的 **Run workflow**。若需本機重現，請使用全新工作目錄及 Node.js 24，依序執行 `npm run bootstrap`、`npm run stage` 和 `npm test`。通用 DMG 在 Apple Silicon Mac 執行 `npm run build:mac`，Intel 執行器下載相同檔案後執行 `node tools/build.mjs --verify-only`。完整雙向交換與 WebKit 流程見 [建置設定](.github/workflows/mac.yml)。

MyPad 著作權及原授權條件維持不變。
