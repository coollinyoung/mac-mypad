# MyPad macOS 免啟用碼版 v1.0.63

**看板運作中改選網卡後，會自動重新驗證並恢復連線。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## 教師換網卡後自動恢復連線

看板運作中改選網卡後，MyPad 會重新驗證並恢復連線。原卡離線時，只自動切換到本次執行中唯一已驗證且硬體相符的替代網卡。無法判定時，請按「重新偵測」再選卡。

沿用原專屬網址及資料。切換會更新公開 DNS 中的 IP，核對原網址、網卡、DNS、Let’s Encrypt 公開憑證及 HTTPS 後才發出新邀請。教師權限仍依有效登入帳號及各看板授權，學生須重掃新 QR 碼。取消等待或停止看板後不會自行重開。

若先前指定 Safari 或 Chrome，驗證通過後會嘗試用原瀏覽器開啟。若只啟動並產生 QR 碼，恢復後也只顯示新碼。

## 啟動失敗自動診斷

按啟動後，展開「啟動診斷」，查看已等待秒數，以及教師主機、網卡與 IP、專屬網址、DNS 解析、公開憑證、HTTPS 連線和教師瀏覽器七項結果。遇到紅色叉號，先依下方提示處理。標示「未執行」的步驟尚未檢查。

- 等待 DNS 更新時可按「取消等待」。先核對網卡，重試會清除上次結果。遇到憑證警告請停止登入。
- 若看板仍在運作，只有瀏覽器尚未連線，請重新載入或按「開啟我的看板」，不用停板。瀏覽器連上後仍需完成登入。
- 需要協助時，按「複製診斷結果」。若無法自動複製，請手動複製已選取的文字。只提供版本、等待秒數、各步驟狀態與固定提示，不含 IP 位址、網址、帳號、邀請碼或原始錯誤，程式不會自動上傳。

## 複製與畫筆快捷鍵

若瀏覽器無法自動複製，AI 助手、簡報下載網址、分享邀請文字及看板連結會保留選取內容。依畫面提示完成複製即可。

| 開啟看板的裝置 | 複製已選取的內容 | 畫筆復原 | 畫筆重做 |
|---|---|---|---|
| Mac | ⌘C | ⌘Z | ⇧⌘Z（Shift + Command + Z） |
| Windows、Linux | Ctrl+C | Ctrl+Z | Ctrl+Y |
| iPhone、iPad、Android | 長按選取內容，再點「複製」 | 點「復原」 | 點「重做」 |

更新後從啟動程式重新開啟看板。已開著舊版看板的裝置請先保存編輯，再重新整理頁面。原教室專屬網址、使用者、看板、教材和備份均沿用。

## 正式下載

[正式發布頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.63) · [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-1.0.63-universal.dmg) · [DMG 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-1.0.63-universal.dmg.sha256)

[完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-Offline-v1.0.63.zip) · [ZIP 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-Offline-v1.0.63.zip.sha256)

MyPad-macOS-Offline-v1.0.63.zip　270,575,001 位元組，SHA-256 為 `3f6a80f5ed3a8f2b24c3e8f5404a896dfbf825b19cc7233a65fb432938764386`。

離線部署包內含同一份 DMG、校驗檔、免連網閱讀的 MyPad-Mac.html、README、SDD、建置驗收紀錄及逐檔校驗清單。安裝和校驗可離線進行。啟動教室、DNS、登入及 Google Drive 服務需要網路。

**已安裝 MyPad 的教師**請先匯出完整本機 ZIP，保留舊 App 副本。下課後停板並退出，在 Finder 的「應用程式」替換 App。請用原 Mac 使用者帳戶，保留資料目錄、鑰匙圈、主機識別、原專屬網址與教材。

- v1.0.51 至 v1.0.62 可從「軟體更新」檢查並下載。
- v1.0.50 或更早版本請手動更新。若本機版號已為 v1.0.63，更新器不會重複提示。

## 連接 Google Drive

1. 在安裝 MyPad 的 Mac 啟動教室，以 Google 或新北市教育帳號登入教師看板。在「我的看板」按「授權我的 Google Drive」，或從啟動程式「資料與備份」按「授權 Google Drive」。
2. 在這台 Mac 的瀏覽器選擇要使用的 Google 帳號，確認權限後再同意。登入看板和授權 Drive 分開辦理。
3. 保持 MyPad 開啟。若 Safari 詢問是否打開「MyPad」，請確認是自己剛發起的授權、名稱正確，再選擇打開。回原面板核對已連接的 Drive 帳號。若已連接正確帳號，無須解除再授權。
4. **若仍看到「此連線並不安全」、憑證警告或其他程式名稱，請返回或取消。** 不要關閉 Safari 安全設定。請關閉舊版授權分頁，從「應用程式」開啟 v1.0.63 後重新發起。逾 10 分鐘、登出或停板後，舊的授權請求失效。
5. 整機備份由啟動程式處理，位置為 MyPad/Server。單一看板從「看板資料」處理，位置為 MyPad/Pad。連接 Drive 本身不會自動上傳整間教室。
6. 若彈出分頁遭阻擋，改用啟動程式。若按鈕仍為灰色，確認已從「應用程式」開啟正式版、已在教師主機登入。學校限制第三方授權時請洽管理員。可繼續用本機 ZIP，無須提供帳密、權杖或 JSON 設定。

**待實機確認**　Safari 真人授權、Keychain 跨重啟、雲端備份上傳與下載還原仍待補測。授課前請先保存本機 ZIP。

## 先核對 SHA-256

請使用同版檔案與配對的校驗檔，保留原檔名。開啟「終端機」，輸入 `cd` 和一個空格，把資料夾從 Finder 拖入後按 Return。

**完整離線部署包**先在解壓縮前核對 ZIP。

```sh
shasum -a 256 -c MyPad-macOS-Offline-v1.0.63.zip.sha256
```

顯示 `OK` 後解壓縮，切換到含有 SHA256SUMS.txt 的資料夾，逐項核對。

```sh
shasum -a 256 -c SHA256SUMS.txt
```

**直接下載或從離線包取出 DMG**，在 DMG 與同名校驗檔所在資料夾執行下列兩行。

```sh
shasum -a 256 -c MyPad-macOS-1.0.63-universal.dmg.sha256
shasum -a 256 MyPad-macOS-1.0.63-universal.dmg
```

第一行應顯示 `MyPad-macOS-1.0.63-universal.dmg: OK`。第二行的 64 碼應完全相同。正式 DMG 大小為 270,500,831 位元組，SHA-256 為

```text
7fe621faed80108a30add3e8878a560b15c313a456ebf566f58ed3ccdacba8ef
```

若出現 FAILED、找不到檔案或任何一碼不同，請停止並重新核對來源。SHA-256 用於核對檔案是否相符，無法保證軟體安全或取代 Apple 公證。

## 首次安裝與「強制打開」

1. **安裝到 Mac。** 校驗通過後打開 DMG，把 MyPad 拖到「應用程式」。退出磁碟映像，從 Finder 的「應用程式」連按兩下 MyPad。若已開啟，直接核對版本即可。
2. **先看警告。** 若僅提示 Apple 無法驗證 MyPad 或開發者，先按「完成」。只有在確定來源可信、檔案未遭更動、具備授權且願意承擔風險時，才繼續。
3. **只為 MyPad 設定例外。** 開啟「蘋果選單」→「系統設定」→「隱私權與安全性」，向下捲到「安全性」。找到已阻擋的 MyPad，按旁邊的「強制打開」或「打開」。
4. **確認是 MyPad。** 在「要打開 MyPad 嗎？」視窗再次核對名稱，選「強制打開」或「打開」。若你已在這個確認視窗且完成前述核對，可直接從這一步繼續。只在 macOS 系統提示中以 Touch ID 或 Mac 登入密碼驗證。若有疑慮，按「完成」停止。
5. **確認結果。** 從「應用程式」再次開啟，核對 MyPad 側欄的 v1.0.63。系統通常會記住這份 App 的例外。

**找不到按鈕？** 按鈕通常只在嘗試開啟後約一小時內出現。可從「應用程式」再試一次，重新查看設定。仍找不到或按鈕呈灰色，請停止並洽管理員。請勿停用 Gatekeeper、移除隔離標記或繞過 MDM。瀏覽器若顯示 HTTPS 憑證警告，請停止登入。

[Apple 安全提示說明](https://support.apple.com/zh-tw/102445) · [Apple 單一 App 例外操作](https://support.apple.com/zh-tw/guide/mac-help/mh40617/mac)

[需求與驗收條件](https://github.com/coollinyoung/mac-mypad/blob/v1.0.63/docs/SDD.md) · [測試紀錄與待驗清單](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) · [正式建置](https://github.com/coollinyoung/mac-mypad/actions/runs/51980453879)

這是獨立的 macOS 教師主機。教師在 Mac 開啟教室，師生從瀏覽器登入，教材保存在教師的 Mac。使用 [Windows 免啟用碼版 v1.0.49](https://github.com/coollinyoung/cloudlogin-mypad/tree/5d3704f7c862cd5fb40ef415528fca5d57dac45b) 的看板與備份格式。其他版本與共用登入服務維持原狀。

## v1.0.63 啟動方式與部署前準備

選好網卡後按啟動按鈕。網卡下方會顯示目前步驟和已等待秒數。換卡時若需等待 DNS 更新，可在同一處取消。

部署前，請由有權代表部署單位的管理者確認並接受 [Let’s Encrypt 訂戶協議](https://letsencrypt.org/documents/LE-SA-v1.8-July-06-2026.pdf)，確認獲准公開所選 IP 並自動申請與續期。啟動時，隨機名稱與所選 IP 會寫入公開 DNS，憑證名稱也會公開。教材留在教師主機。程式不會代個別教師建立同意紀錄。

## 停板後重新連線

若自動換卡未完成或遇到憑證異常而停板，燈號轉紅，等待秒數及邀請會清除。請先恢復連線，按「重新偵測」並確認網卡。若沒有自動啟動，再按啟動按鈕。等待從 0 秒開始。教師用原帳號開啟看板，學生請重掃本次邀請。

## 換網卡後以教師帳號開啟看板

請等專屬網址就緒，從啟動程式按「開啟我的看板」。教師能開啟的看板依目前有效的登入帳號和逐板授權決定，換網卡不會改變看板歸屬。登入逾期請用原帳號登入，教師不用掃學生 QR 碼。學生須使用本次新碼。

## 啟動進度與重試

切換實體網卡後，先更新專屬網址指向。DNS 最多等待 75 秒，期間可取消。已送出的更新不會撤回。主機在發碼及開瀏覽器前均核對 HTTPS、IP 與服務狀態。若瀏覽器暫時拒絕連線，稍候重載或按「開啟我的看板」，無須停止教室。

## v1.0.63 的連線方式

真實 IP（公網 IPv4）與虛擬 IP（私有 IPv4）均可使用。請選擇學生可連到的實體 Wi-Fi 或有線網卡。兩者沿用專屬網址及 Let’s Encrypt 公開憑證，無須重建教室。教材與帳號設定保留在教師 Mac。

公網可能從校外連到。請先核對學校規定與防火牆範圍，僅向班級提供當次邀請。以公網啟動時，主機從所選 IPv4 直連共用登入服務。若網路轉換位址或代理使來源不符，請改選學生能連到的私有 IP。切換後請等候 DNS 生效，再掃當次新碼。

**Mac 版固定使用專屬網址與 Let’s Encrypt 公開憑證。** 已移除兩種原 IP 連線模式與手動安裝根憑證的入口。Mac 和 iPad 無須安裝教室根憑證。這項變更只涉及教室 HTTPS，應用程式仍未經 Apple 公證。

- 原有專屬網址、主機識別、教室與教材保留。請停用舊 IP 書籤，重啟看板後改掃新碼。
- 啟動需要網際網路。校園 DNS 須能將 `mypad.dns.army` 下的專屬名稱解析到所選 IPv4，學生須能連到該 IP 的 TCP 8943。同網段與可互通的跨網段使用同一入口。
- 簽發失敗時只可沿用尚有效、通過核對的原公開憑證。無有效憑證時停止啟動。憑證過期時停止看板。

## 從舊版升級

最低建置設定為 macOS 13，兩種架構均在 macOS 15 執行器驗收。校內實機仍待補測。

1. **已安裝 v1.0.51 至 v1.0.62** 的教師可以依下方「軟體更新」步驟下載並安裝。
2. **從 Mac v1.0.50 或更早版本首次更新**時，先在「資料與備份」匯出完整 ZIP，停止看板並退出舊版。保留原應用程式副本。開啟新 DMG，將 MyPad 拖到「應用程式」，使用原 Mac 使用者帳戶開啟。請保留原資料目錄及鑰匙圈，無須重設教室或匯入備份。舊版沒有檢查更新按鈕，這次請手動安裝。
3. 確認側欄顯示 v1.0.63，再檢查看板、附件及原教室專屬網址。重啟後學生仍須使用當次邀請，教師從啟動程式以原帳號開啟看板。舊版保留在 [v1.0.62 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.62)、[v1.0.59 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.59)、[v1.0.58 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.58)、[v1.0.58 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.58)、[v1.0.57 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.57)、[v1.0.53 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.53)、[v1.0.51 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.51)、[v1.0.50 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.50) 與 [v1.0.49 下載頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49)。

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

整機可輸入班級前綴，例如 `612-MyPad-YYYYMMDD-1.zip`，單板為 `看板名稱-YYYYMMDD-1.zip`。兩者按臺灣日期累加編號，不覆寫舊檔。請將 ZIP 保存在受保護的位置。教師可另行授權 Google Drive。Google 帳號登入沿用既有共用登入服務。

**網址與資料**　Mac 資料根目錄為 `~/Library/Application Support/tw.mypad.mac.pilot/`。備份還原保留目的主機的連線設定。Windows 端原網址與資料不動。新 Mac 取得獨立名稱，沒有自動接管原機 DNS 的功能。更換設備不會讓舊邀請或登入工作階段在新機生效。

## 維護與重建

Drive 授權使用 [macOS 回傳處理](src/drive-return.mjs) 與 [教師連接器調整](tools/drive-return.patch)，瀏覽器不再經過本機 HTTP 服務交回授權。請勿將權杖、授權碼或用戶端設定加到日誌或程式庫。


工作流程以唯讀權限取得原始碼與已公開發行的 MyPad 通用桌面安裝包，在每台執行器的獨立目錄重建。採用固定提交與上游鎖檔，僅在暫存副本修正兩個失效的套件下載位置，仍由 npm 驗證原 SHA-512。桌面啟動器調整放在 [tools/stage.mjs](tools/stage.mjs)，瀏覽器交付邏輯放在 [src/launcher.mjs](src/launcher.mjs)，專屬網址與憑證檢查放在 [src/public-https.mjs](src/public-https.mjs)。未包含正式資料或任何私人設定。

Mac 建置需有 `7zz`。建置腳本先驗證固定版本通用桌面安裝檔的 SHA-256，只解出已分發的桌面用戶端設定並核對內容。全程不執行該安裝檔，不讀取私人設定或教師權杖。

重建請使用 Actions 的 **Run workflow**。若需本機重現，請使用全新工作目錄及 Node.js 24，依序執行 `npm run bootstrap`、`npm run stage`、`node .work/upstream/node_modules/playwright/cli.js install webkit` 和 `npm test`。通用 DMG 在 Apple Silicon Mac 執行 `npm run build:mac`，Intel 執行器下載相同檔案後執行 `node tools/build.mjs --verify-only`。Mac 更新流程使用 [更新模組](src/mac-updates.mjs)，兩種架構都執行 [公開更新檔驗證](tools/mac-download.mjs)。完整雙向交換與 WebKit 流程見 [建置設定](.github/workflows/mac.yml)。

MyPad 著作權及原授權條件維持不變。
