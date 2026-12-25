# MyPad macOS 免啟用碼版 v1.0.57

**安裝限制｜未經 Apple 公證。** 只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋請停止安裝，保留提示，請勿停用防護。

## 選好網卡即可啟動

選擇實體 Wi-Fi 或有線網卡，按「啟動並開啟我的看板」或「啟動並產生 QR Code」。網卡下方顯示目前步驟和已等待秒數。跨步驟持續累計，等待 DNS 時可以取消，重試從 0 秒開始。

部署方須先確認訂戶協議與公開 DNS 授權。隨機名稱和所選 IP 會寫入公開 DNS，系統自動申請及續期。啟動時不再要求教師勾選，不建立個人同意紀錄。

## 換網卡後以教師帳號開啟看板

請等專屬網址就緒，從啟動程式按「開啟我的看板」。教師能開啟的看板依目前有效的登入帳號和逐板授權決定，換網卡不會改變看板歸屬。登入逾期請用原帳號登入，教師不用掃學生 QR 碼。學生須使用本次新碼。

## 啟動進度、換卡及重試

保留原專屬網址、鑰匙圈、主機身分、帳號和教材。減少無 IPv4 介面的查詢。實體網卡的真實 IP 與虛擬 IP 都使用 Let’s Encrypt 公開憑證，公網仍須核對來源。換卡先更新 IP，等待 DNS 最多 75 秒，期間可取消。首次簽發另需時間。開啟瀏覽器前核對 HTTPS 與服務。暫時拒絕連線會重試，若未收到教師瀏覽器回應會提示重開，無須停板。遇憑證警告請停止登入。

## 下載與操作

Apple Silicon 與 Intel 共用 [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg) · [安裝檔校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-1.0.57-universal.dmg.sha256)

[完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip) · [離線包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip.sha256)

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

## 發布後公開下載及更新驗收

2026-12-25 核對 [v1.0.57 正式頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.57)、[最新發行](https://github.com/coollinyoung/mac-mypad/releases/latest) 與未公證限制。公開下載版本固定網址及 latest 的通用 DMG 與校驗檔，另下載固定網址的完整離線部署包與校驗檔。六次下載的大小和 SHA-256 均與本機相同。部署包內含發布前驗收快照，包內六個檔案的 SHA-256 均通過。

- [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip) SHA-256 為 `b5c4e0e50896df718b7742910ace872a96ebdf98d83a2f4572f83ae1a9748e3b`。
- [部署包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.57/MyPad-macOS-Offline-v1.0.57.zip.sha256) 本身 SHA-256 為 `08fc8efcd2bb4309f73a9b233490655356bf44aac863e04e2f9620894500dc2a`。

使用 v1.0.56 更新模組在 Windows 隔離目錄實測偵測、下載、SHA-256 和快取。v1.0.57 不再提示更新。此次用測試替身接收隔離標記，未執行 Finder 替換。Actions 在兩種 Mac 架構驗證的線上更新下載為前版 v1.0.56。校內受管 iPad、成人教師真人登入、實體 Mac 換卡及安裝更新仍須補測。
