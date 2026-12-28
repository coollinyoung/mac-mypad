# MyPad macOS 免啟用碼版 v1.0.73

## 正式發布後的公開驗收

隔離環境實際停止本機 TCP 服務，Chrome 51 秒、WebKit 2.2 秒後復原。兩者皆在原分頁接續教師入口，片段保留且沒有產生快取。此項為額外複驗，未重複計入自動測試總數。

[正式版 v1.0.73](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.73) · [公開驗收明細](releases/v1.0.73-publication.json) · [雙架構更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/52268309347)

- 以未登入方式回讀 24 項（專案與發行頁、最新版本與標籤 API，以及 19 個標籤下的異動檔）。9 個正式附件全部下載，共 547,502,851 位元組。SHA-256 與建置檔及 GitHub 摘要一致。另下載 latest 通用 DMG 和校驗檔核對，未重複計入 9 個附件。另確認 v1.0.72 的 9 個原下載網址與摘要維持不變。
- 核對 SHA256SUMS.txt 的 8 個項目、3 個獨立校驗檔、離線包內的 17 個項目及內附 DMG。離線包包含建置時的驗收紀錄，本段於正式發布後補登。
- v1.0.72 原更新程式可偵測 v1.0.73、下載、核對與複用快取。macOS 15 的 Apple Silicon 與 Intel 執行器另驗證正式下載、SHA-256、隔離屬性、hdiutil 驗證與確認後開啟流程。同版本不重複提示。使用隔離目錄及模擬開啟事件，未替換使用者的 App。
- 完整離線部署包 SHA-256 為 6318406713503f6f2fa58573302fdd32f3e1be6b9b0eb2c4a0579edefed0d002。
- 離線部署包校驗檔本身的 SHA-256 為 e725ebec03cb0b6945b5863c452d3b199967f6c088209c0b12536c42de500451。

## MAC-10、MAC-16 建置與驗收

[GitHub Actions 52266049990](https://github.com/coollinyoung/mac-mypad/actions/runs/52266049990) 已通過 windows-source、mac、windows-restore、intel 四項工作。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/674dc0a6be4e604277d13ccf171bf77b63202334)。

本機 177 項自動測試通過（Mac 117、相容性 35、看板 25），0 失敗、0 略過。另以五種 iPhone WebKit 配置各模擬 5 次，共 25 次。已用隔離服務重現 TCP 拒絕連線並確認同一分頁恢復。Actions 驗證通用 DMG、Apple Silicon 及 Intel 執行與 Windows、Mac 合成備份雙向還原。人工安裝及校內連線另測。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 換網卡後拒絕連線自動重試

換網卡後請保持 MyPad 開啟。DNS 更新沿用原規則，一般最多 75 秒，仍查到舊位址時最多 120 秒。接著啟動器會核對 DNS 和 HTTPS，換卡時須連續兩次通過。開板、開啟瀏覽器前各最多檢查 12 次、65 秒。可按「取消等待」。

同一台教師電腦、同一瀏覽器成功載入新版入口後，若支援 Service Worker，日後遇到暫時斷線可在原分頁重試。若已顯示拒絕連線，請在啟動器確認網卡，再按「開啟我的看板」。不必連續點擊或刪除教室。遇到憑證警告請停止登入。

保留原專屬網址、教師帳號、教材、附件及備份。真實 IP、虛擬 IP 均使用 Let’s Encrypt 公開憑證。學生請重掃當次新碼。

換卡後連續兩次核對所有 DNS 回應、所選網卡、憑證、指紋、版本和 HTTPS。開板與開啟教師瀏覽器前各最多 12 次、65 秒。只重查，不重寫 DNS。取消、換卡、憑證失效或逾時均不得放行。教師瀏覽器限指定入口 GET 導覽遇到網路失敗時重試，不快取教室內容，不重送登入、邀請、貼文或 HTTP 拒絕回應。校內真人、受管 iPad 和實機另測。

## 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.73-universal.dmg | `3adbba53ad7395f8dc4ddb3ab592d323a7cb3bbd086b4405414c69b4a0581090` |
| MyPad-macOS-1.0.73-universal.dmg.sha256 | `f9f659fa2ea8f9dcaa18904522862b8a71680c7f2af0da0f33b71b1674a5c274` |
| actions | `370b179144874f136f8a47dcb98173fce513492e9d9cfc228d9c462d6a9c78df` |
| windows-google-server | `65fc4041db8daaef9cef9bc9550e463ca41e39a18f37cda917c1b2328a957672` |
| windows-google-pad | `540fb33820d0e1eee110e56863c9fe7151d0b72bae78e13f43247a35a9fe7dbe` |
| windows-ntpc-server | `1201922a3016c7361a2dbcd7053573b7d0d8b3a4ec96e4c99975d51a4ec0e458` |
| windows-ntpc-pad | `540fd7baa31ff7ded7aa43a4ad133784030fed1d4cd271148c67c0c6fc9624f6` |
| mac-google-server | `4f734c33b075ced0846d2cf6bd63df30dec545d40ac2771c043793b9cb34232a` |
| mac-google-pad | `b2bf58de3cff90083e062912938d6b3782ed9b7dec9da57f552a1090539b2c66` |
| mac-ntpc-server | `4f8f2cc512a7dd768051fc08c258144d89e14592c5acd3438c187fb49ff3dad4` |
| mac-ntpc-pad | `cce7e1179ba4317eef2d67e14b841319b7523119eae1152b0213eb00616b2fe0` |

actions 表示 Actions 的通用 DMG 產物 ZIP。另八項為雙向還原用合成測試檔。離線包本身請用 [正式發行頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.73) 的同名 .sha256 核對。[發布後驗收](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 與 [前版紀錄](https://github.com/coollinyoung/mac-mypad/blob/27a8cf8f0d46381a0c75655cd23fcb53650c8bb0/docs/ACCEPTANCE.md) 分開保留。

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
