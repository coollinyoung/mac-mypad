# MyPad macOS 免啟用碼版

## v1.0.58 測試建置 · 修正 Google Drive 授權

v1.0.57 的 Mac 安裝檔缺少 Drive 桌面設定，導致教師登入後無法點選授權。v1.0.58 修正封裝。試裝版仍未經 Apple 公證，只有 ad hoc 簽章。正式版與自動更新來源維持 v1.0.57。

1. 登入 GitHub，從 [v1.0.58 成功建置](https://github.com/coollinyoung/mac-mypad/actions/runs/51779531267) 下載 [MyPad-macOS-Universal](https://github.com/coollinyoung/mac-mypad/actions/runs/51779531267/artifacts/17846422088)（附件有保存期限）。解壓縮後在該資料夾執行 `shasum -a 256 -c MyPad-macOS-1.0.58-universal.dmg.sha256`，確認顯示 `OK`，並與[驗收紀錄](docs/ACCEPTANCE.md)中同一次建置的雜湊核對。若未通過請停止安裝。
2. 先匯出完整本機 ZIP，下課後停板並結束 MyPad。使用原 Mac 帳戶，在「應用程式」替換 MyPad，保留原資料與鑰匙圈。請先閱讀下方未公證警告及首次打開步驟，啟動後確認版本為 v1.0.58。
3. 在教師主機以 Google 或新北市教育帳號登入，「我的看板」按「授權我的 Google Drive」，或到啟動程式「資料與備份」按「授權 Google Drive」。在同一台 Mac 的瀏覽器選擇帳號，核對權限後自行同意。回到 MyPad 核對 Drive 帳號。登入看板不會自動授權 Drive。
4. 若瀏覽器阻擋彈出分頁，可改用啟動程式。若學校限制授權，請洽管理員。教師仍可直接使用本機 ZIP。不必自行建立專案、輸入金鑰或提交帳密。

## v1.0.57 正式下載與安裝（文件修訂 2）

**未經 Apple 公證。** MyPad v1.0.57 只有 ad hoc 簽章，未使用 Developer ID。第一次打開時，macOS 門禁（Gatekeeper）可能提示「Apple 無法驗證 MyPad」。請先核對來源與檔案，再決定是否開啟。

**遇到下列情況請停止。** 來源不明、校驗失敗、系統指出檔案已損壞、已偵測到惡意軟體或會損害電腦時，請勿強制打開。學校管理的 Mac 須先取得授權。若 MDM 或校方政策阻擋，請洽資訊人員。

[通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg) · [DMG 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg.sha256)　適用 Apple Silicon 和 Intel Mac。

[完整離線部署包（文件修訂 2）](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip) · [ZIP 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip.sha256)　含同一份 DMG、新版操作說明及逐檔校驗清單。

請選檔名含 `docs-r2` 的 ZIP 與校驗檔。修訂版 ZIP 共 270,502,247 位元組，SHA-256 為 `961c313e664bc06c66f225507d9ce5bcf771fb98ec77978214b32906d4b8330b`。舊版離線包保留，通用 DMG 沿用原檔。

**已裝舊版的教師**請先在「資料與備份」匯出完整 ZIP。下課後停板並退出舊版，再用原 Mac 帳戶替換 App。保留資料目錄及鑰匙圈，沿用原網址和教材。

## 先核對 SHA-256

請從 [MyPad v1.0.57 正式下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.57) 取得同一組檔案。保留原檔名，將檔案和同名的 `.sha256` 放在同一資料夾。若有「(1)」等重複檔名，請改在空資料夾重新下載，避免核對到舊檔。

在「終端機」輸入 `cd` 加一個空格，把該資料夾從 Finder 拖進視窗，按 Return。依下載方式選一條路徑。

### 直接下載 DMG

```sh
shasum -a 256 -c MyPad-macOS-1.0.57-universal.dmg.sha256
shasum -a 256 MyPad-macOS-1.0.57-universal.dmg
```

第一行應顯示 `MyPad-macOS-1.0.57-universal.dmg: OK`。第二行開頭的 64 碼必須與下方完全相同。DMG 大小為 270,445,510 位元組。

```text
552009d48707cc6ff9e48875da208b756bd529d32d1cae5cef98cdd7f5ae39d1
```

### 使用完整離線部署包

解壓縮前，先在 ZIP 與校驗檔所在資料夾執行下列指令。若瀏覽器已自動解壓縮，請先取得原始 ZIP。

```sh
shasum -a 256 -c MyPad-macOS-Offline-v1.0.57-docs-r2.zip.sha256
```

看到 ZIP 檔名及 `OK` 後才解壓縮。用相同的 `cd` 方法切換到含 `SHA256SUMS.txt` 的資料夾，再逐檔核對。

```sh
shasum -a 256 -c SHA256SUMS.txt
```

每一項都須顯示 `OK`。再執行上方兩行 DMG 指令。先讀解壓縮資料夾中的 `MyPad-Mac.html`。原 DMG 內的說明保留發行時的版本。

**出現 FAILED、找不到檔案或任何一碼不同時，請停止安裝。** 核對所在資料夾、檔名和版本，再從正式頁重新下載。SHA-256 只能確認檔案是否相符，無法保證軟體安全或取代 Apple 公證。

## 首次安裝與「強制打開」

1. **安裝到 Mac。** 校驗通過後打開 DMG，把 MyPad 拖到「應用程式」。退出磁碟映像，從 Finder 的「應用程式」連按兩下 MyPad。若已開啟，直接核對版本即可。
2. **先看警告。** 若僅提示 Apple 無法驗證 MyPad 或開發者，先按「完成」。只有在確定來源可信、檔案未遭更動、具備授權且願意承擔風險時，才繼續。
3. **只為 MyPad 設定例外。** 開啟「蘋果選單」→「系統設定」→「隱私權與安全性」，向下捲到「安全性」。找到已阻擋的 MyPad，按旁邊的「強制打開」或「打開」。
4. **確認是 MyPad。** 在「要打開 MyPad 嗎？」視窗再次核對名稱，選「強制打開」或「打開」。若你已在這個確認視窗且完成前述核對，可直接從這一步繼續。只在 macOS 系統提示中以 Touch ID 或 Mac 登入密碼驗證。若有疑慮，按「完成」停止。
5. **確認結果。** 從「應用程式」再次開啟，核對 MyPad 側欄的 v1.0.57。系統通常會記住這份 App 的例外。

**找不到按鈕？** 按鈕通常只在嘗試開啟後約一小時內出現。可從「應用程式」再試一次，重新查看設定。仍找不到或按鈕呈灰色，請停止並洽管理員。請勿停用 Gatekeeper、移除隔離標記或繞過 MDM。瀏覽器若顯示 HTTPS 憑證警告，請停止登入。

[Apple 安全提示說明](https://support.apple.com/zh-tw/102445) · [Apple 單一 App 例外操作](https://support.apple.com/zh-tw/guide/mac-help/mh40617/mac)

[需求與驗收條件](docs/SDD.md) · [測試紀錄與待驗清單](docs/ACCEPTANCE.md) · [GitHub Actions](https://github.com/coollinyoung/mac-mypad/actions/workflows/mac.yml)

這是獨立的 macOS 教師主機。教師在 Mac 開啟教室，師生從瀏覽器登入，教材保存在教師的 Mac。使用 [Windows 免啟用碼版 v1.0.49](https://github.com/coollinyoung/cloudlogin-mypad/tree/5d3704f7c862cd5fb40ef415528fca5d57dac45b) 的看板與備份格式。其他版本與共用登入服務維持原狀。

## v1.0.57 啟動方式與部署前準備

選好網卡後按啟動按鈕。網卡下方會顯示目前步驟和已等待秒數。換卡時若需等待 DNS 更新，可在同一處取消。

部署前，請由有權代表部署單位的管理者確認並接受 [Let’s Encrypt 訂戶協議](https://letsencrypt.org/documents/LE-SA-v1.8-July-06-2026.pdf)，確認獲准公開所選 IP 並自動申請與續期。啟動時，隨機名稱與所選 IP 會寫入公開 DNS，憑證名稱也會公開。教材留在教師主機。程式不會代個別教師建立同意紀錄。

## 換網卡後以教師帳號開啟看板

請等專屬網址就緒，從啟動程式按「開啟我的看板」。教師能開啟的看板依目前有效的登入帳號和逐板授權決定，換網卡不會改變看板歸屬。登入逾期請用原帳號登入，教師不用掃學生 QR 碼。學生須使用本次新碼。

## 啟動進度與重試

切換實體網卡後，先更新專屬網址指向。DNS 最多等待 75 秒，期間可取消。已送出的更新不會撤回。主機在發碼及開瀏覽器前均核對 HTTPS、IP 與服務狀態。若瀏覽器暫時拒絕連線，稍候重載或按「開啟我的看板」，無須停止教室。

## v1.0.57 的連線方式

真實 IP（公網 IPv4）與虛擬 IP（私有 IPv4）均可使用。請選擇學生可連到的實體 Wi-Fi 或有線網卡。兩者沿用專屬網址及 Let’s Encrypt 公開憑證，無須重建教室。教材與帳號設定保留在教師 Mac。

公網可能從校外連到。請先核對學校規定與防火牆範圍，僅向班級提供當次邀請。以公網啟動時，主機從所選 IPv4 直連共用登入服務。若網路轉換位址或代理使來源不符，請改選學生能連到的私有 IP。切換後請等候 DNS 生效，再掃當次新碼。

**Mac 版固定使用專屬網址與 Let’s Encrypt 公開憑證。** 已移除兩種原 IP 連線模式與手動安裝根憑證的入口。Mac 和 iPad 無須安裝教室根憑證。這項變更只涉及教室 HTTPS，應用程式仍未經 Apple 公證。

- 原有專屬網址、主機識別、教室與教材保留。請停用舊 IP 書籤，重啟看板後改掃新碼。
- 啟動需要網際網路。校園 DNS 須能將 `mypad.dns.army` 下的專屬名稱解析到所選 IPv4，學生須能連到該 IP 的 TCP 8943。同網段與可互通的跨網段使用同一入口。
- 簽發失敗時只可沿用尚有效、通過核對的原公開憑證。無有效憑證時停止啟動。憑證過期時停止看板。

## 從舊版升級

最低建置設定為 macOS 13，兩種架構均在 macOS 15 執行器驗收。校內實機仍待補測。

1. **已安裝 v1.0.51 至 v1.0.56** 的教師可以依下方「軟體更新」步驟下載並安裝。
2. **從 Mac v1.0.50 或更早版本首次更新**時，先在「資料與備份」匯出完整 ZIP，停止看板並退出舊版。保留原應用程式副本。開啟新 DMG，將 MyPad 拖到「應用程式」，使用原 Mac 使用者帳戶開啟。請保留原資料目錄及鑰匙圈，無須重設教室或匯入備份。舊版沒有檢查更新按鈕，這次請手動安裝。
3. 確認側欄顯示 v1.0.57，再檢查看板、附件及原教室專屬網址。重啟後學生仍須使用當次邀請，教師從啟動程式以原帳號開啟看板。舊版保留在 [v1.0.56 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.56)、[v1.0.53 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.53)、[v1.0.51 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.51)、[v1.0.50 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.50) 與 [v1.0.49 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49)。

## 軟體更新

從 v1.0.51 起，開啟 Mac 版 MyPad 啟動器即可檢查更新，無須啟動教室。

1. 按左側「軟體更新」→「檢查更新」。也可以在「資料與備份」下方的「版本資訊」直接按「檢查更新」。
2. 若有新版，按「下載更新」。可查看進度或取消下載。檢查和下載都不會中斷授課。若已是最新版，畫面只顯示檢查與資料夾按鈕。
3. 下載完成後會核對 SHA-256。要在 Finder 找到檔案，按「開啟下載資料夾」。遇到網路問題可重新檢查，若校驗失敗請勿開啟檔案。
4. 下課後先在「資料與備份」匯出完整備份 ZIP，再回「軟體更新」按「安裝更新」。按取消可繼續授課。確認後會再次核對檔案和映像，安全停止看板、開啟 DMG 並退出 MyPad。若正在處理備份或還原，請等完成再試。
5. **在 Finder 將 MyPad 拖入「應用程式」完成替換**，依校方規定操作。再次開啟 MyPad，核對版本、原網址及教材。若再次遇到驗證提示，請按上方首次安裝指引核對。若 MDM 阻擋，請停止安裝。

更新只在 Mac 啟動器操作。系統只在教師主動使用時取得正式版本及安裝檔，不會上傳教室、教材或登入資料。檔案雜湊供核對下載內容，本版仍未取得 Apple 公證。

## 教師啟動與 iPad 連線

1. 在「教學空間」選擇學生裝置可連到的實體 Wi-Fi 或有線網卡。初次驗收請使用隔離教室。若只讓一台 iPad 加入，可在「進階設定」輸入該裝置的校內 IPv4。
2. 確認所選網卡可供學生連線。啟動後可在網卡下方查看進度及已等待秒數。教材留在 Mac，請勿分享當次邀請網址。
3. 按「啟動並開啟我的看板」。主機會核對網路、專屬名稱、憑證及教室連線，首次簽發需要一些時間。只想啟動主機可按「啟動並產生 QR Code」，稍後按「開啟我的看板」。
4. 教師先在這台 Mac 用 Google 或新北市教育帳號登入。全新教室的第一位成功登入者會成為授課教師。請先核對「我的看板」和身分，再投影 QR Code。學生用 iPad 相機掃當次 QR，在 Safari 一般分頁登入。
5. 在「HTTPS 連線」查看專屬名稱、指紋及效期。啟動時會核對已保存的憑證，運作期間通常每 12 小時檢查一次，接近到期時自動續期。續期失敗會提示並重試，關閉程式期間不會在背景續期。
6. 下課後按「停止看板」。換網卡前請先結束授課，重新啟動後請學生重掃新碼。請沿用同一個 Mac 使用者與鑰匙圈，保留主機識別及原教室資料。

### 無法開啟或連線時

- 若瀏覽器沒有開啟，展開「選擇瀏覽器」，指定 Safari 或 Google Chrome。首次使用該瀏覽器前請先自行完成初始設定。
- 若無法啟動，請確認已連上網際網路、系統時間正確、網卡可用、校園 DNS 可解析到所選 IPv4。若學生無法連線，請依校方規定核對區域網路及 TCP 8943 的連線權限。
- 若看見憑證警告，請停止登入，核對日期及專屬名稱，確認已使用新碼。請勿忽略安全警告、安裝舊根憑證或重設教室。

## Windows 與 Mac 雙向移轉

請只使用合成資料與隔離教室。移轉前先分別備份來源及目的教室。**切勿把 Windows 的應用程式資料目錄、登入狀態、私鑰或憑證檔直接覆蓋到另一台主機。**

| 想移轉的內容 | 從來源主機匯出 | 在目的主機操作 |
|---|---|---|
| 完整教室 | 啟動器「資料與備份」→「匯出完整備份 ZIP」，位於 `MyPad/Server` | 原擁有者識別碼相符時，在啟動器選「匯入備份 ZIP」，核對統計再確認。原教室另外保留，還原後重新登入。 |
| 單一看板 | 看板齒輪「看板資料」→「備份看板」，位於 `MyPad/Pad` | 選「匯入看板」載入單板 ZIP，建立新副本，原有看板保留。 |
| Google 帳號換新主機 | 由原教師匯出有權移轉的單一看板 | 用單板流程匯入。Google 識別碼隨主機改變，即使信箱相同也不能整機覆寫。 |

原教室以新北市教育帳號認領時，請用同一個新北帳號認領新的測試教室。系統核對的是實際擁有者識別碼。若原新北帳號曾綁定另一個身分，請先確認識別碼相符，遇到拒絕時使用單板流程。

整機可輸入班級前綴，例如 `612-MyPad-YYYYMMDD-1.zip`，單板為 `看板名稱-YYYYMMDD-1.zip`。兩者按臺灣日期累加編號，不覆寫舊檔。請將 ZIP 保存在受保護的位置。v1.0.57 僅附本機 ZIP 功能，v1.0.58 試裝版可另行授權 Google Drive。Google 帳號登入沿用既有共用登入服務。

**網址與資料**　Mac 資料根目錄為 `~/Library/Application Support/tw.mypad.mac.pilot/`。備份還原保留目的主機的連線設定。Windows 端原網址與資料不動。新 Mac 取得獨立名稱，沒有自動接管原機 DNS 的功能。更換設備不會讓舊邀請或登入工作階段在新機生效。

## 維護與重建

工作流程以唯讀權限取得原始碼與已公開發行的 MyPad 通用桌面安裝包，在每台執行器的獨立目錄重建。採用固定提交與上游鎖檔，僅在暫存副本修正兩個失效的套件下載位置，仍由 npm 驗證原 SHA-512。桌面啟動器適配放在 [tools/stage.mjs](tools/stage.mjs)，瀏覽器交付邏輯放在 [src/launcher.mjs](src/launcher.mjs)，專屬網址與憑證檢查放在 [src/public-https.mjs](src/public-https.mjs)。未包含正式資料或任何私人設定。

Mac 建置需有 `7zz`。建置腳本先驗證固定版本通用桌面安裝檔的 SHA-256，只解出已分發的桌面用戶端設定並核對內容。全程不執行該安裝檔，不讀取私人設定或教師權杖。

重建請使用 Actions 的 **Run workflow**。若需本機重現，請使用全新工作目錄及 Node.js 24，依序執行 `npm run bootstrap`、`npm run stage`、`node .work/upstream/node_modules/playwright/cli.js install webkit` 和 `npm test`。通用 DMG 在 Apple Silicon Mac 執行 `npm run build:mac`，Intel 執行器下載相同檔案後執行 `node tools/build.mjs --verify-only`。Mac 更新流程使用 [更新模組](src/mac-updates.mjs)，兩種架構都執行 [公開更新檔驗證](tools/mac-download.mjs)。完整雙向交換與 WebKit 流程見 [建置設定](.github/workflows/mac.yml)。

MyPad 著作權及原授權條件維持不變。
