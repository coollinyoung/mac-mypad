# MyPad macOS 免啟用碼版 v1.0.55

**安裝限制｜未經 Apple 公證。** 只有 ad hoc 簽章，未使用 Developer ID。Gatekeeper 或學校 MDM 可能阻擋安裝或首次啟動。若遭阻擋請停止安裝，保留提示，請勿停用防護。

## 啟動進度、換卡及重試

保留原專屬網址、鑰匙圈、主機身分、帳號和教材。減少無 IPv4 介面的查詢。實體網卡的真實 IP 與虛擬 IP 都使用 Let’s Encrypt 公開憑證，公網仍須核對來源。換卡先更新 IP，等待 DNS 最多 75 秒，期間可取消。首次簽發另需時間。開啟瀏覽器前核對 HTTPS 與服務。暫時拒絕連線會重試，若未收到教師瀏覽器回應會提示重開，無須停板。遇憑證警告請停止登入。

## 下載與操作

Apple Silicon 與 Intel 共用 [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.55/MyPad-macOS-1.0.55-universal.dmg) · [安裝檔校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.55/MyPad-macOS-1.0.55-universal.dmg.sha256)

[完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.55/MyPad-macOS-Offline-v1.0.55.zip) · [離線包校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.55/MyPad-macOS-Offline-v1.0.55.zip.sha256)

DMG 共 270,454,442 位元組，SHA-256 為 `13347d865f527af34fcc9e443458f699691d0456171e456e6c15907ffb7d5aa4`。

安裝前先備份。v1.0.51 至 v1.0.54 可從「軟體更新」檢查及下載。舊版請手動下載。下課後結束看板、退出程式，在 Finder 拖移替換並沿用原 Mac 帳戶。離線包可離線核對和安裝，DNS、啟動與真人登入仍須有網路。

## MAC-10、MAC-09、MAC-08 驗收

[GitHub Actions 51736441358](https://github.com/coollinyoung/mac-mypad/actions/runs/51736441358) 四項工作均成功。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/2a726ba14dbbfb6f84b64af41d51bb164430aab9)。Windows 參考測試 12 項，Mac 測試 37 項，兼容性測試 35 項，iPhone WebKit 模擬 25 次。Apple Silicon、Intel 驗證同一映像。兩端驗證前版下載、SHA-256、隔離標記及掛載，八份合成備份雙向核對。切換位址、暫時性失敗、逾時、取消後重選、錯誤指紋及版本攔截採隔離測試。

本版依單次安排先發行，實體 Mac 首次安裝、原機更新、鑰匙圈跨重啟、實地換卡、公開簽發與續期、校內 Safari 和 Chrome 教師真人登入、受管 iPad 雙登入及實機資料核對仍待補驗。只限成人教師，不使用正式學生帳號。

## 正式版公開下載及線上更新驗收

2026-12-25 已核對 [正式版](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.55)、[最新版本](https://github.com/coollinyoung/mac-mypad/releases/latest)、專案頁與公開 API。兩條下載路徑各取得 DMG 與校驗檔，固定網址另取得離線包與校驗檔，共六次。檔案大小與 SHA-256 均相符。離線包內附[發布時的驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/b8ff3df5bdc07d96af35aee5a13120db82700044/docs/ACCEPTANCE.md)。

- 離線包 SHA-256　`79a9e9de41a4be2c5f1ba3bf9117021fff3f71c0eaf34da097a75c32d46db9b7`
- 離線包校驗檔本身 SHA-256　`3d4c99d9f35b339d9cc3ec898bed62fb4932d65d9bc38ee841dc1308c5e602e7`

以 v1.0.54 的原版更新模組在隔離目錄檢查、下載 v1.0.55、驗證與重用快取。v1.0.55 不重複提示更新。公開下載測試的系統隔離標記使用測試替身，未在教師電腦覆蓋安裝。

## 建置校驗

[Actions 通用映像外層封裝](https://github.com/coollinyoung/mac-mypad/actions/runs/51736441358/artifacts/17829990260) SHA-256 為 `f7b5f1255b943487a84f40546fd16c566946984a08d8fb36e1084c974921cd6a`。DMG 校驗檔本身 SHA-256 為 `1fe87addf36bc249dcaf03d506322ee0bc2c844e71a8caeefcf8505cba3f0410`。

| 合成備份來源、身分與類型 | SHA-256 |
|---|---|
| windows-google-server | `ba2d756acba831e4aaa32dbf15ed4078e1261a28838160cf938e021ee88be14d` |
| windows-google-pad | `d7a2db65416431ef2d16f4ecd2c39b9a2218f12b193798d744821ba4fa1a9e03` |
| windows-ntpc-server | `58696cde0673cc75e6be071381a3f308b28a5e2d3215ae207b65c714e366ec34` |
| windows-ntpc-pad | `64f3eb76bf86e4a8ee39f6a04c8e696e07ee023490bac6c35e98faf201fa44bc` |
| mac-google-server | `a001bebe158196879a150e353f9468d10d8a30686cb73238fcf643e8e4a37215` |
| mac-google-pad | `3f184add43b6802ae6fbe5f94eaf07704598cd5216c2e12569b5ecdfbbae4722` |
| mac-ntpc-server | `4432521fdf9f8d55bb8b7e0592b91745a0bfa667a9fae5b9b1e6a1adc1d78821` |
| mac-ntpc-pad | `25d51a5471ec7473a26ca0069aa5897ff470c9731520118bdd2f5f496b860e16` |

[操作說明](../README.md) · [SDD](SDD.md) · [前版驗收](https://github.com/coollinyoung/mac-mypad/blob/cc2e8935d7d3ee4b1ccaa9a8dfd5cbb6db484eb2/docs/ACCEPTANCE.md)
