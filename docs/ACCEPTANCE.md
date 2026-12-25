# macOS v1.0.58 · Drive 授權試裝驗收

依 [SDD MAC-13](SDD.md) 驗證。正式下載與線上更新維持 v1.0.57。

[GitHub Actions 51779531267](https://github.com/coollinyoung/mac-mypad/actions/runs/51779531267) 四項工作一次通過。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/7f0ba266917aa2561925a506d91c6ba59a4cf3c2) · [試裝 DMG 與校驗檔](https://github.com/coollinyoung/mac-mypad/actions/runs/51779531267/artifacts/17846422088)（需登入 GitHub，附件有保存期限）。此建置只有 ad hoc 簽章，未經 Apple 公證。請依 [安裝說明](../README.md) 核對來源及校驗值。

| 檔案 | 位元組 | SHA-256 |
|---|---:|---|
| `MyPad-macOS-1.0.58-universal.dmg` | 270,487,571 | `e28d2bc565b8e23f55ef72b5804f7b416dd3d7d463c56b5c895851ea4d2ecc2a` |
| `MyPad-macOS-1.0.58-universal.dmg.sha256` | 99 | `4e58f66caec2dcc61fe96bfd368e3921a18ed14599b04008102802d565bffe52` |
| Actions 原始 ZIP | 270,488,018 | `daab3890721d63785326d1e569d03d9727d1757855b3824fb2e9997d4145aad9` |

已下載 Actions 附件，與 GitHub 的 ZIP 摘要、同包校驗檔及兩種架構的 DMG 實測值逐一核對相符。請在解壓縮後的資料夾執行 `shasum -a 256 -c MyPad-macOS-1.0.58-universal.dmg.sha256`，確認顯示 `OK`。

- Windows 參考測試 12 項、Mac 測試 45 項（含 MAC-13 五項）、相容性測試 35 項、iPhone WebKit 模擬 25 次全部通過。Windows 僅使用隔離的參考程式。
- Apple Silicon 與 Intel 均掛載同一份 DMG，核對通用架構、簽章結構、版本與 Drive 資源。兩端的應用程式回報 `driveAvailable: true`，重啟與 ZIP 還原通過。預設瀏覽器、Safari、Chrome 均成功讀取本機測試頁。兩端下載及驗證現行 v1.0.57 正式更新，v1.0.58 尚未上架。
- 本機以實際組裝的桌面設定確認兩個入口均產生 Google 授權請求，測試在回環位址模擬拒絕，未向 Google 發送授權資料。
- 本機隔離測試已確認打包路徑與設定校驗、錯誤設定下的本機 ZIP、Google 及新北教師的兩個入口、禁止學生與遠端裝置發起授權、WebKit 首頁按鈕及重啟後讀取授權。Google 交換與鑰匙圈使用測試替身，沒有使用真人資料。
- 實機待測。成人教師在 Mac 上透過 Safari 或 Chrome 進行 Google 同意，確認啟動器與首頁顯示同一 Drive 帳號、重開後仍有效，並用測試教材核對備份和匯入。既有 MAC-08、受管 iPad 及未公證安裝限制維持不變。

<details><summary>v1.0.58 雙向還原的 8 份合成 ZIP（匯出與還原 SHA-256 一致）</summary>

| 來源、教師、類型 | SHA-256 |
|---|---|
| mac · google · Pad | `9ea2f92b6b7d6995a5df1ba4507dd61ca7503fc2d66682cb895dd780a2bd680d` |
| mac · google · Server | `e90b1e0680b14c1a77f8d3969f7a945a35448c32465e5db33ca4550d9884bcfc` |
| mac · ntpc · Pad | `0959bd1b62cc0339f45b8795cd214704c419d0b36abfbd940c5a63917c153ff9` |
| mac · ntpc · Server | `95b6bb07ec2ccbcd2a41e117fc631f481d39eff772d89dd70657e16eb38d027f` |
| windows · google · Pad | `b0e6ab6f0d8c6bace229f714d47a8b70af8895285107bd425555ffbd56fcdd00` |
| windows · google · Server | `0b7bc2af8150184d98000eb7a27e35dcc118316b8746e651c5a06f4316deeaf2` |
| windows · ntpc · Pad | `2501269b534089485a495a8a7145ce58e31702e7bbf911f10fd08d9732bf2e21` |
| windows · ntpc · Server | `2b36048f11a1c367e0fae2453650d93ed9eedd9e152d34ffdf3ce3399694d6ae` |

</details>

# MyPad macOS 免啟用碼版 v1.0.57

**未經 Apple 公證。** MyPad v1.0.57 只有 ad hoc 簽章，未使用 Developer ID。第一次打開時，macOS 門禁（Gatekeeper）可能提示「Apple 無法驗證 MyPad」。請先核對來源與檔案，再決定是否開啟。

**遇到下列情況請停止。** 來源不明、校驗失敗、系統指出檔案已損壞、已偵測到惡意軟體或會損害電腦時，請勿強制打開。學校管理的 Mac 須先取得授權。若 MDM 或校方政策阻擋，請洽資訊人員。

[首次安裝、SHA-256 校驗與「強制打開」](../README.md) · [文件修訂 2 完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip) · [新版 ZIP 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip.sha256)

原始通用 DMG 與軟體更新來源維持不變。下方初次發布的下載結果只計原始附件。

## 選好網卡即可啟動

選擇實體 Wi-Fi 或有線網卡，按「啟動並開啟我的看板」或「啟動並產生 QR Code」。網卡下方顯示目前步驟和已等待秒數。跨步驟持續累計，等待 DNS 時可以取消，重試從 0 秒開始。

部署方須先確認訂戶協議與公開 DNS 授權。隨機名稱和所選 IP 會寫入公開 DNS，系統自動申請及續期。啟動時不再要求教師勾選，不建立個人同意紀錄。

## 換網卡後以教師帳號開啟看板

請等專屬網址就緒，從啟動程式按「開啟我的看板」。教師能開啟的看板依目前有效的登入帳號和逐板授權決定，換網卡不會改變看板歸屬。登入逾期請用原帳號登入，教師不用掃學生 QR 碼。學生須使用本次新碼。

## 啟動進度、換卡及重試

保留原專屬網址、鑰匙圈、主機身分、帳號和教材。減少無 IPv4 介面的查詢。實體網卡的真實 IP 與虛擬 IP 都使用 Let’s Encrypt 公開憑證，公網仍須核對來源。換卡先更新 IP，等待 DNS 最多 75 秒，期間可取消。首次簽發另需時間。開啟瀏覽器前核對 HTTPS 與服務。暫時拒絕連線會重試，若未收到教師瀏覽器回應會提示重開，無須停板。遇憑證警告請停止登入。

## 下載與操作

Apple Silicon 與 Intel 共用 [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg) · [安裝檔校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg.sha256)

[原版離線包（歷史）](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip) · [原版離線包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip.sha256)

DMG 共 270,445,510 位元組，SHA-256 為 `552009d48707cc6ff9e48875da208b756bd529d32d1cae5cef98cdd7f5ae39d1`。

安裝前先備份。v1.0.51 至 v1.0.56 可從「軟體更新」檢查及下載。舊版請手動下載。下課後結束看板、退出程式，在 Finder 拖移替換並沿用原 Mac 帳戶。離線包可離線核對和安裝，DNS、啟動與真人登入仍須有網路。

## MAC-12、MAC-11、MAC-10、MAC-09、MAC-08 驗收

[GitHub Actions 51757424298](https://github.com/coollinyoung/mac-mypad/actions/runs/51757424298) 四項工作均成功。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/305708ab389ae29e037011f4b9fde98f6bf077f3)。Windows 參考測試 12 項，Mac 測試 40 項，兼容性測試 35 項，iPhone WebKit 模擬 25 次。Apple Silicon、Intel 驗證同一映像。兩端驗證前版下載、SHA-256、隔離標記及掛載，八份合成備份雙向核對。切換位址、暫時性失敗、逾時、取消後重選、錯誤指紋及版本攔截採隔離測試。

本版依單次安排先發行，實體 Mac 首次安裝、原機更新、鑰匙圈跨重啟、實地換卡、公開簽發與續期、校內 Safari 和 Chrome 教師真人登入、受管 iPad 雙登入及實機資料核對仍待補驗。只限成人教師，不使用正式學生帳號。

## 建置校驗

[Actions 通用映像外層封裝](https://github.com/coollinyoung/mac-mypad/actions/runs/51757424298/artifacts/17837982334) SHA-256 為 `b53738c045c86dfb4682ccc8de11a70af3bf4a13465507b3e9dd9da4e8e48631`。DMG 校驗檔本身 SHA-256 為 `e66dbd9e98432f7b0abddb4001bd5853327fca9f6476715fef035e870f2b2205`。

| 合成備份來源、身分與類型 | SHA-256 |
|---|---|
| windows-google-server | `cc9cde630a3b93a2cb6e20d19cd9b3bf84fe02fe66d9a6ebd265ceff4f7fbdbb` |
| windows-google-pad | `524c382ba2c712f9332fc473839ac64cdb4bca6247404899cde83d75ea2ea2ba` |
| windows-ntpc-server | `ba600c420f165cab94eeeb38cb961d74ec48b5a83c1dfce568874eae3db259d1` |
| windows-ntpc-pad | `37cecae3768eb5191318332d329decb2eab5c1e05eadb5be90a04789590b89e1` |
| mac-google-server | `e90547fbd36226920c23bd98f448cb1ee0172119e5f3b77b32c965fea4cfc823` |
| mac-google-pad | `85ad95b082e475c56553093c8c3ac020318da2abe87d012e52a42a2a49eddf58` |
| mac-ntpc-server | `5c9b584649ca674d98cd8140c3a400e7edbe31fe6d49fa5ef71b1e2ddb7a9009` |
| mac-ntpc-pad | `2d950bf7e0630014f871c68dc28ad1d65b07710fb9d92e15f095f7c06322b4b5` |

[操作說明](../README.md) · [SDD](SDD.md) · [前版驗收](https://github.com/coollinyoung/mac-mypad/blob/b9939770768aace9ad3064336bdab8645b448c50/docs/ACCEPTANCE.md)

## 初次發布後公開下載及更新驗收（原版離線包）

2026-12-25 核對 [v1.0.57 正式頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.57)、[最新發行](https://github.com/coollinyoung/mac-mypad/releases/latest) 與未公證限制。公開下載版本固定網址及 latest 的通用 DMG 與校驗檔，另下載固定網址的完整離線部署包與校驗檔。六次下載的大小和 SHA-256 均與本機相同。部署包內含發布前驗收快照，包內六個檔案的 SHA-256 均通過。

- [原版離線包（歷史）](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip) SHA-256 為 `b5c4e0e50896df718b7742910ace872a96ebdf98d83a2f4572f83ae1a9748e3b`。
- [部署包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip.sha256) 本身 SHA-256 為 `08fc8efcd2bb4309f73a9b233490655356bf44aac863e04e2f9620894500dc2a`。

使用 v1.0.56 更新模組在 Windows 隔離目錄實測偵測、下載、SHA-256 和快取。v1.0.57 不再提示更新。此次用測試替身接收隔離標記，未執行 Finder 替換。Actions 在兩種 Mac 架構驗證的線上更新下載為前版 v1.0.56。校內受管 iPad、成人教師真人登入、實體 Mac 換卡及安裝更新仍須補測。

## MAC-08 首次安裝指引驗收（v1.0.57 文件修訂 2）

本次更新文件與完整離線部署包，保留原標籤、四個原始附件及下載網址。新增以下兩個附件後共六個，軟體版本仍為 v1.0.57。原 DMG 及其內附說明未變動。首次安裝請先閱讀新版 ZIP 解壓縮資料夾中的 `MyPad-Mac.html` 或 [專案操作說明](../README.md)。

| 本次新增的公開下載 | 位元組 | SHA-256 |
|---|---:|---|
| [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip) | 270,502,247 | `961c313e664bc06c66f225507d9ce5bcf771fb98ec77978214b32906d4b8330b` |
| [ZIP 校驗檔本身](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57-docs-r2.zip.sha256) | 106 | `efd7127eba638c0be19ca0ab3f4c74e49e90418683351c2655fc328496032a31` |

- 以未登入連線回讀固定下載頁、Latest、修訂版 ZIP 與其校驗檔，以及 Latest 的 DMG 與其校驗檔。公開下載的大小與 SHA-256 均相符。重新解壓並逐項比對清單內六個檔案，DMG 與原版相同。壓縮檔內的驗收紀錄保留封裝當時的內容。
- 在 Windows 隔離目錄以 Perl `shasum` 執行文件的校驗指令，原檔通過，缺檔、錯誤檔案和同名錯檔旁另有正確副本時均未通過。WebKit、Chrome 離線檢查 375、820、1366 像素寬度，校驗、開啟、教學、搬移四個錨點均可用。
- 更新模組測試 8 項通過。新增附件後，用前一版版號檢查仍能找到 v1.0.57 並認出已驗證的本機 DMG，同版不重複提示。未執行安裝。
- 本次未重建 App 或 DMG。上方 Actions 紀錄屬於原始建置。實體 Mac 的首次啟動、安全性視窗、本人授權、受管裝置限制與 Finder 替換仍待補驗。請勿將文件檢查列為實機驗收。
