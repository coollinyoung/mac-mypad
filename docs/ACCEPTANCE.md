# MyPad macOS 免啟用碼版 v1.0.75

## 正式發布後的公開驗收

隔離環境實際停止本機 TCP 服務，Chrome 13 秒、WebKit 2.2 秒後復原。兩者皆在原分頁接續教師入口，片段保留且沒有產生快取。此項為額外複驗，未重複計入自動測試總數。

[正式版 v1.0.75](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.75) · [公開驗收明細](releases/v1.0.75-publication.json) · [雙架構更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/52280609944)

- 以未登入方式回讀 23 項（專案與發行頁、最新版本與標籤 API，以及 18 個標籤下的異動檔）。9 個正式附件全部下載，共 547,620,262 位元組。SHA-256 與建置檔及 GitHub 摘要一致。另下載 latest 通用 DMG 和校驗檔核對，未重複計入 9 個附件。另確認 v1.0.74 的 9 個原下載網址與摘要維持不變。
- 核對 SHA256SUMS.txt 的 8 個項目、3 個獨立校驗檔、離線包內的 17 個項目及內附 DMG。離線包包含建置時的驗收紀錄，本段於正式發布後補登。
- v1.0.74 原更新程式可偵測 v1.0.75、下載、核對與複用快取。macOS 15 的 Apple Silicon 與 Intel 執行器另驗證正式下載、SHA-256、隔離屬性、hdiutil 驗證與確認後開啟流程。同版本不重複提示。使用隔離目錄及模擬開啟事件，未替換使用者的 App。另以兩組隔離目錄驗證下載校驗與快取重用。
- 完整離線部署包 SHA-256 為 f337f7346c9e4347dec358fc2e3a464e01a00a328cdd5b84a143c8a9de38bb42。
- 離線部署包校驗檔本身的 SHA-256 為 3b436fd0d9556e0a800b13fea0197ea87a650f2950735e25b723be9252dccc44。

## MAC-10、MAC-16 建置與驗收

[GitHub Actions 52278626915](https://github.com/coollinyoung/mac-mypad/actions/runs/52278626915) 已通過 windows-source、mac、windows-restore、intel 四項工作。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/33d57e896f41400d121cd685f3eddca91c627b22)。

本機 185 項自動測試通過（Mac 125、相容性 35、看板 25），0 失敗、0 略過。另以五種 iPhone WebKit 配置各模擬 5 次，共 25 次。隔離環境暫停 TCP 服務 2.2 秒（WebKit）與 13 秒（Chrome），分別在第二次、第三次於原分頁恢復。持續拒絕時實測最多 3 次，每次失敗後等 10 秒，期間可取消。Actions 驗證通用 DMG、Apple Silicon 及 Intel 執行與 Windows、Mac 合成備份雙向還原。另以模擬登入站驗證第 25 秒收到暫時失敗後，倒數 10 秒重試。看板初次併跑時一項 iPad Mini 逾時，維持原時限整組重跑 25 項通過。人工安裝及校內連線另測。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 換網卡首次連線提示與 DNS 更新重試

換卡按下啟動就顯示完整提示。DNS 位址更新暫時失敗時倒數 10 秒再試，含首次最多 3 次，成功即停，可按「取消等待」。首次連線即顯示「換網卡重新連線，自動嘗試3次，可以按取消。第一次連接成功後，往後可加快速度，請耐心等待...」下方另列次數或倒數。例如第 25 秒遇到暫時失敗，約第 35 秒進行第 2 次。若網卡變動、限流、遭拒或結果不明，請依診斷處理。更新確認後等待 DNS 解析通常最多 75 秒，仍查到舊位址時可延至 120 秒。

同一台教師電腦、同一瀏覽器成功載入新版入口後，支援 Service Worker 的瀏覽器可在原分頁重試入口連線，含首次最多 3 次，每次失敗後等 10 秒。已交給瀏覽器時可停止載入或關閉分頁。若仍遭拒，請先核對網卡再按「開啟我的看板」。不必刪除教室，遇到憑證警告請停止登入。

保留原專屬網址、教師帳號、教材、附件及備份。真實 IP、虛擬 IP 均使用 Let’s Encrypt 公開憑證。學生請重掃當次新碼。

換卡選定真實或虛擬 IP，從首次啟動顯示完整提示及次數。DNS 位址更新階段僅在連線未建立或登入站明確回報業者暫時失敗時倒數 10 秒，重驗原卡及目標，含首次最多 3 次。原站先讀回核對，相符不重寫。取消、換卡、拒絕、限流或回覆不明不得繼續。後續 DNS、憑證和 HTTPS 檢查維持原規則。

## 建置產物校驗

|檔案|SHA-256|
|---|---|
| mac-google-server | `46523fb237b1f4c71b1b650802de6d5751b5cdedd1b766e9a1135402346c0130` |
| mac-google-pad | `b8a44470d8e455d1f0e88cc8ccc1c265551e627465fd708a42e373e8ff0a5d62` |
| mac-ntpc-server | `992f992312cf20b0f180e2655436911c414215c13578ac8476049e0a8c0571c0` |
| mac-ntpc-pad | `37f166d39587bfb040daf8416865c656a0e04bbe4fb3947f39831f232b8f9aa0` |
| MyPad-macOS-1.0.75-universal.dmg | `427fa2bbc669739a3bb24726dbd65876a67d81e891c4a058607156e0f82776e5` |
| MyPad-macOS-1.0.75-universal.dmg.sha256 | `cbc50fa21b9ab134f5a3a0a29471cbadb3158f722e60479284289fce8ab16a32` |
| actions | `106c3dd8fd38bd6b82c628a964307f06f427c36296cc128de5835a7265a54134` |
| windows-google-server | `933a885be8bbaf67edf501b8729c9c048bce252542941d7d8be571895d11bbba` |
| windows-google-pad | `7e424f5ae8902d304b52a5768c4109226b6b5d55a00014242d52ce03c3bbb50b` |
| windows-ntpc-server | `9e4e99c9d8fd535612f000d08d07bd52b81b4276486bd4883251f518327ce614` |
| windows-ntpc-pad | `e5a1621af28ad07fd56d14e62b73b7e9c612b43f77d01e669f8083ee40a527ad` |

actions 表示 Actions 的通用 DMG 產物 ZIP。另八項為雙向還原用合成測試檔。離線包本身請用 [正式發行頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.75) 的同名 .sha256 核對。[發布後驗收](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 與 [前版紀錄](https://github.com/coollinyoung/mac-mypad/blob/5d99eea332944612020b4a8c3f5de40ab0413854/docs/ACCEPTANCE.md) 分開保留。

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
