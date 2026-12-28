# MyPad macOS 免啟用碼版 v1.0.74

## 正式發布後的公開驗收

隔離環境實際停止本機 TCP 服務，Chrome 13 秒、WebKit 2.2 秒後復原。兩者皆在原分頁接續教師入口，片段保留且沒有產生快取。此項為額外複驗，未重複計入自動測試總數。

[正式版 v1.0.74](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.74) · [公開驗收明細](releases/v1.0.74-publication.json) · [雙架構更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/52273439046)

- 以未登入方式回讀 22 項（專案與發行頁、最新版本與標籤 API，以及 17 個標籤下的異動檔）。9 個正式附件全部下載，共 547,600,404 位元組。SHA-256 與建置檔及 GitHub 摘要一致。另下載 latest 通用 DMG 和校驗檔核對，未重複計入 9 個附件。另確認 v1.0.73 的 9 個原下載網址與摘要維持不變。
- 核對 SHA256SUMS.txt 的 8 個項目、3 個獨立校驗檔、離線包內的 17 個項目及內附 DMG。離線包包含建置時的驗收紀錄，本段於正式發布後補登。
- v1.0.73 原更新程式可偵測 v1.0.74、下載、核對與複用快取。macOS 15 的 Apple Silicon 與 Intel 執行器另驗證正式下載、SHA-256、隔離屬性、hdiutil 驗證與確認後開啟流程。同版本不重複提示。使用隔離目錄及模擬開啟事件，未替換使用者的 App。本機第一次下載測試由操作端中止。使用全新暫存目錄及原目錄各自重測，均通過下載校驗與快取重用。
- 完整離線部署包 SHA-256 為 bf28595375a2756c39b0cf11ad4cb8decb5f95fbf3638ab443983ec0518702e2。
- 離線部署包校驗檔本身的 SHA-256 為 44a0eb00bf9665fe518fbadfcc36ede51984b1c4f99d6331e765dc4226cdbfba。

## MAC-10、MAC-16 建置與驗收

[GitHub Actions 52271307861](https://github.com/coollinyoung/mac-mypad/actions/runs/52271307861) 已通過 windows-source、mac、windows-restore、intel 四項工作。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/0db6b1481c3215782d5101bcdc175f05c7c3b399)。

本機 180 項自動測試通過（Mac 120、相容性 35、看板 25），0 失敗、0 略過。另以五種 iPhone WebKit 配置各模擬 5 次，共 25 次。隔離環境暫停 TCP 服務 2.2 秒（WebKit）與 13 秒（Chrome），分別在第二次、第三次於原分頁恢復。持續拒絕時實測最多 3 次，每次失敗後等 10 秒，期間可取消。Actions 驗證通用 DMG、Apple Silicon 及 Intel 執行與 Windows、Mac 合成備份雙向還原。人工安裝及校內連線另測。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 換網卡後自動重連三次

換網卡後立即連線，暫時失敗時隔 10 秒再試，含首次最多 3 次。成功即停止，可按「取消等待」。 DNS 更新仍依原規則，通常最多 75 秒，持續查到舊位址時最多 120 秒。開板及首次開啟教師瀏覽器前各自檢查，換卡須連續兩次核對 DNS 與 HTTPS。畫面提示「換網卡重新連線，自動嘗試3次，可以按取消。第一次連接成功後，往後可加快速度，請耐心等待...」

同一台教師電腦、同一瀏覽器成功載入新版入口後，支援 Service Worker 的瀏覽器可在原分頁重試入口連線，含首次最多 3 次，每次失敗後等 10 秒。已交給瀏覽器時可停止載入或關閉分頁。若仍遭拒，請先核對網卡再按「開啟我的看板」。不必刪除教室，遇到憑證警告請停止登入。

保留原專屬網址、教師帳號、教材、附件及備份。真實 IP、虛擬 IP 均使用 Let’s Encrypt 公開憑證。學生請重掃當次新碼。

換網卡後，開板及首次開啟教師瀏覽器前各自立即嘗試，暫時失敗後等 10 秒，含首次各最多 3 次、65 秒。每次須連續兩次核對 DNS 與 HTTPS，通過即停。取消、再次換卡、憑證失效、指紋或版本不符均不得放行。不重寫 DNS。教師瀏覽器限指定入口 GET 導覽網路失敗時隔 10 秒重試，共最多 3 次。不快取教材、不重送登入、邀請、貼文或 HTTP 拒絕回應。

## 建置產物校驗

|檔案|SHA-256|
|---|---|
| mac-google-server | `6c6421099879639e13b82195e89fe56ec6467fec86ac490488bd10687e90d460` |
| mac-google-pad | `a49cd57da36b2506debf2cf9565d0f51b5d235c05ad9647aae6cbf44690a7f84` |
| mac-ntpc-server | `962548dfd8f0b24eab9f3ed312a2026bbe91889bd5824982439376f4826cad44` |
| mac-ntpc-pad | `ab32a5ef293e2acf3ca9b22e7eb09b748cece49d61a6891a66ae75c4d2ef46e8` |
| windows-google-server | `4b6fe47e6721544ca8e0299dcb256c9615754acb40a0c872253ddc9dcb95af34` |
| windows-google-pad | `16a74ada49c59195c0f733051ae62d84925b20b979e3fb4d2af6bf9840ab7272` |
| windows-ntpc-server | `2b52ea9e4ce6d18d9ba2616340da3966689e2e1de9f9710629a92da314031b2e` |
| windows-ntpc-pad | `50925dc2401ed95a4fae25252cc1fdf8b0166b962948292eb031d3710167daa9` |
| MyPad-macOS-1.0.74-universal.dmg | `c8558c997e317f16a564753b75a5f05af6c28291a9e3b5676d1787cf5b3ceb4e` |
| MyPad-macOS-1.0.74-universal.dmg.sha256 | `10922e8896eab52c201f510e334c2b0ffc30e060910cbe135cdd068c67c91801` |
| actions | `042e71a9c88323f6b1b0c0c2851a1794c66ba65dba53fa28ddf718198bf60aa4` |

actions 表示 Actions 的通用 DMG 產物 ZIP。另八項為雙向還原用合成測試檔。離線包本身請用 [正式發行頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.74) 的同名 .sha256 核對。[發布後驗收](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 與 [前版紀錄](https://github.com/coollinyoung/mac-mypad/blob/a4c408e2db6c4a8881865b80355e2df505f3b2fa/docs/ACCEPTANCE.md) 分開保留。

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
