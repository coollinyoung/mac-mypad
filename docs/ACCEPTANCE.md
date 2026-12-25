# MyPad macOS 免啟用碼版 v1.0.56

**安裝限制｜未經 Apple 公證。** 只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋請停止安裝，保留提示，請勿停用防護。

## 換網卡後以教師帳號開啟看板

請等專屬網址就緒，從啟動程式按「開啟我的看板」。教師能開啟的看板依目前有效的登入帳號和逐板授權決定，換網卡不會改變看板歸屬。登入逾期請用原帳號登入，教師不用掃學生 QR 碼。學生須使用本次新碼。

## 啟動進度、換卡及重試

保留原專屬網址、鑰匙圈、主機身分、帳號和教材。減少無 IPv4 介面的查詢。實體網卡的真實 IP 與虛擬 IP 都使用 Let’s Encrypt 公開憑證，公網仍須核對來源。換卡先更新 IP，等待 DNS 最多 75 秒，期間可取消。首次簽發另需時間。開啟瀏覽器前核對 HTTPS 與服務。暫時拒絕連線會重試，若未收到教師瀏覽器回應會提示重開，無須停板。遇憑證警告請停止登入。

## 下載與操作

Apple Silicon 與 Intel 共用 [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-1.0.56-universal.dmg) · [安裝檔校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-1.0.56-universal.dmg.sha256)

[完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-Offline-v1.0.56.zip) · [離線包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-Offline-v1.0.56.zip.sha256)

DMG 共 270,467,026 位元組，SHA-256 為 `d18368437d5b97389e38642c3d253e883d6f9f4e2eeeef0a9ccaf21e9c99bec2`。

安裝前先備份。v1.0.51 至 v1.0.55 可從「軟體更新」檢查及下載。舊版請手動下載。下課後結束看板、退出程式，在 Finder 拖移替換並沿用原 Mac 帳戶。離線包可離線核對和安裝，DNS、啟動與真人登入仍須有網路。

## MAC-11、MAC-10、MAC-09、MAC-08 驗收

[GitHub Actions 51746570526](https://github.com/coollinyoung/mac-mypad/actions/runs/51746570526) 四項工作均成功。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/50fd2386978dd3bd12ad957f6e9aa530aac877f7)。Windows 參考測試 12 項，Mac 測試 39 項，兼容性測試 35 項，iPhone WebKit 模擬 25 次。Apple Silicon、Intel 驗證同一映像。兩端驗證前版下載、SHA-256、隔離標記及掛載，八份合成備份雙向核對。切換位址、暫時性失敗、逾時、取消後重選、錯誤指紋及版本攔截採隔離測試。

本版依單次安排先發行，實體 Mac 首次安裝、原機更新、鑰匙圈跨重啟、實地換卡、公開簽發與續期、校內 Safari 和 Chrome 教師真人登入、受管 iPad 雙登入及實機資料核對仍待補驗。只限成人教師，不使用正式學生帳號。

## 建置校驗

[Actions 通用映像外層封裝](https://github.com/coollinyoung/mac-mypad/actions/runs/51746570526/artifacts/17833346781) SHA-256 為 `aba6dc8954f5fec005600cc03bf71a8843c21668e6493aca662e9d38c3bc4be8`。DMG 校驗檔本身 SHA-256 為 `beaa1cdaf2eb51e5ca037142dff3c7e4ab503b749ddfcf70289989f82c12fe5f`。

| 合成備份來源、身分與類型 | SHA-256 |
|---|---|
| mac-google-server | `b1b1bc267014b416dacc221b9312af11986a6e78a4f88dfc8533ed75a860071e` |
| mac-google-pad | `cdd9f56ca854dbbf34847aed8438543d1c3ef546561d8b9a5a3cfbd8f1d1c649` |
| mac-ntpc-server | `64c6480567aa96b5206fe263ddb2cc8adf35ce0593322366b7c3919d91f0a97f` |
| mac-ntpc-pad | `13e5bb52c765048ca739899bdd91bab965fa5b4b42fc64f214ca16d7ec0f9132` |
| windows-google-server | `18e5902f1b5b24b88e1327cb02bc597413c0aefb70b7f950bb61b4dca3ac0142` |
| windows-google-pad | `1aa1a31869e2a51efb5440266beed9220ece8317a164395459935cc3f3954b95` |
| windows-ntpc-server | `fb039f87db15416cd2a2cbc1d8966988392f2bb783579269756040db9c4644bc` |
| windows-ntpc-pad | `fc6379da4a1088f5ad6263de05984a6ac032e860dc2c5042347dbebb44ac88ad` |

[操作說明](../README.md) · [SDD](SDD.md) · [前版驗收](https://github.com/coollinyoung/mac-mypad/blob/28b25a84aa293d200fbe079e2e3a1420d1edc941/docs/ACCEPTANCE.md)

## 發布後公開下載及更新驗收

2026-12-25 核對 [v1.0.56 正式頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.56)、[最新發行](https://github.com/coollinyoung/mac-mypad/releases/latest) 與未公證限制。公開下載版本固定網址及 latest 的通用 DMG 與校驗檔，另下載固定網址的完整離線部署包與校驗檔。六次下載的大小和 SHA-256 均與本機相同。部署包內含發布前驗收快照，包內六個檔案的 SHA-256 均通過。

- [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-Offline-v1.0.56.zip) SHA-256 為 `abc545da963c8e89646bb49df05c83c2716b0ec82443c1f78f501eac246d423d`。
- [部署包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.56/MyPad-macOS-Offline-v1.0.56.zip.sha256) 本身 SHA-256 為 `87b194204f51fb12d835a4569f18a991f908993fb87d21dc2d3d905871bc1542`。

使用 v1.0.55 更新模組在 Windows 隔離目錄實測偵測、下載、SHA-256 和快取。v1.0.56 不再提示更新。此次用測試替身接收隔離標記，未執行 Finder 替換。Actions 在兩種 Mac 架構驗證的線上更新下載為前版 v1.0.55。校內受管 iPad、成人教師真人登入、實體 Mac 換卡及安裝更新仍須補測。
