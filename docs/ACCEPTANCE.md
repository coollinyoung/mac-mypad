# MyPad macOS 免啟用碼版 v1.0.70

## OpenAI 與 Gemini 生成及預覽修正

在「看板工具 → AI 共用金鑰」選擇服務並套用金鑰。「已設定」只代表本分頁已暫存金鑰。開啟「AI 助教 → 生成貼文」，先試一篇不含個資的題目，按「生成並預覽」，核對後再發布。

展開「指定模型」，留白使用預設值。OpenAI 改用 gpt-6.1-terra，Gemini 使用 gemini-4-hydrogen。若專案無權使用，請改選可用型號。費率依模型而異。失敗會保留題目，請依提示核對權限、額度或服務狀態後再手動重試。

## 畫筆、步驟與蓋章後，背景維持滿版

在內容較少的看板開啟「畫筆」，畫第一筆、放置步驟編號或蓋章時，背景會持續覆蓋整個視窗。按「復原」「重做」或「完成」後，底部也不會露出底色。

若筆跡超出視窗，仍可用「移動」捲動查看。既有背景、貼文及畫記都會保留，無須重新設定。更新完成後，請先儲存工作再重新整理原看板。

## AI 共用金鑰新增「查看 API 金鑰申請圖解」

教師開啟「功能與設定 → 看板工具 → AI 共用金鑰」，選 Gemini 或 OpenAI，按「查看 API 金鑰申請圖解」另開教學分頁。Gemini 從第 2 頁開始，OpenAI 從第 4 頁開始。切回原分頁即可繼續填寫或套用，已設定後也能查看。在同一分頁、同一看板與同一教師帳號下，AI 助教和 AI 學習評量共用這個設定。

兩個工具的「設定共用金鑰」都開啟同一個遮蔽欄位。金鑰只暫存在記憶體，切換服務或重新整理後須重新設定。請勿把金鑰貼到貼文、投影或傳給他人。設定時不呼叫模型，使用前請確認校方規範、預覽內容和費用。

[API 串接圖解 PDF](https://github.com/coollinyoung/mac-mypad/blob/v1.0.70/docs/MyPad-AI-API.pdf) · [操作說明](https://github.com/coollinyoung/mac-mypad/blob/v1.0.70/docs/AI-LEARNING.md) · [需求與驗收](https://github.com/coollinyoung/mac-mypad/blob/v1.0.70/docs/SDD.md)

## v1.0.70 建置與驗收

[GitHub Actions 52219726138](https://github.com/coollinyoung/mac-mypad/actions/runs/52219726138) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/eca811f28326fcaf7ea85300d9a0adb9e888784a)。

本版通過 159 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。通用 DMG、雙架構及 Windows 與 Mac 雙向還原由 GitHub Actions 驗證。ACT-08 在 Chrome 及行動版 WebKit 驗證生成操作。另以模擬方式核對兩項服務共 20 次請求及 4 次評量格式檢查，未使用真實金鑰。

另列真實 Gemini 與 OpenAI API 授權、評量與費用、成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。另測 Safari 授權、Apple Silicon 和 Intel 實機首次開啟與更新。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.70-universal.dmg | `0df73258887baef7e6789d4239b51ac92b85d07b5d6b044f916b7f51c4014c7f` |
| MyPad-macOS-1.0.70-universal.dmg.sha256 | `a37a22d80d4212797771fa54bbecf09fb4d1416fc90ef29213cad78a029168f1` |
| actions | `6350c5e4266ba9983be9998d625e8c4e1ac780b83c2f05d57de7fd34c4f39cf1` |
| windows-google-server | `d001b4a6d79a3e9265e20c4cbf21e8b0e0d3b75ebd094b134f92960ba6829590` |
| windows-google-pad | `811b9487d9e6f1fc4ef4def307e9dc66b47d16b48b554346f188ca8c3a52042e` |
| windows-ntpc-server | `06598454d518507ce3f2311a27ccc4cf78cf7d25e6c9ddfaf84708a4c2ddbc08` |
| windows-ntpc-pad | `f3a0b5c80709d0b3761805e3416867abcf90ac824d52e1582c42856450d1f3d1` |
| mac-google-server | `306da7b2df99dbaf94ad06c8424bcd2a419e933f97db4d45f4af4adb1244b0b1` |
| mac-google-pad | `0a68322e58a6420b60e8d880f96e8ad88698e37f90a3eb90a5f76cf2fbdc3dc1` |
| mac-ntpc-server | `9396b81fb351281b327771b55dd0d0b955c7b196c9ba8ca5057456c30bf080f5` |
| mac-ntpc-pad | `e58096d6c50dc93fe70b906d53ac1aa54452535ddf0c63ddcb23c4c155c70309` |

## 正式發布後的公開下載及更新驗收

公開回讀 23 個異動檔案。透過公開網址下載 [v1.0.70](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.70) 的 4 個附件，共 542,998,688 位元組。逐一比對檔案大小和 SHA-256，並核對完整離線部署包內的 11 個檔案。

[發布後驗收 52221847654](https://github.com/coollinyoung/mac-mypad/actions/runs/52221847654) 在 Apple Silicon 與 Intel 上均通過 v1.0.69 → v1.0.70、同版不重複提示、公開下載、SHA-256、隔離標記和映像驗證。另驗證下載快取。未經 Apple 公證，未覆蓋使用中的安裝。真實模型、真人及實機另列補測。

| 附件 | SHA-256 |
| --- | --- |
| [MyPad-macOS-1.0.70-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.70/MyPad-macOS-1.0.70-universal.dmg) | `0df73258887baef7e6789d4239b51ac92b85d07b5d6b044f916b7f51c4014c7f` |
| [MyPad-macOS-1.0.70-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.70/MyPad-macOS-1.0.70-universal.dmg.sha256) | `a37a22d80d4212797771fa54bbecf09fb4d1416fc90ef29213cad78a029168f1` |
| [MyPad-macOS-Offline-v1.0.70.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.70/MyPad-macOS-Offline-v1.0.70.zip) | `9482d88f1626f28eac9441e4a09d9b13bc027936952a5ea28987a4e16c88d95f` |
| [MyPad-macOS-Offline-v1.0.70.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.70/MyPad-macOS-Offline-v1.0.70.zip.sha256) | `e78ec6569847943d3870b1303af4b5b32a27d4de7dc423e2a205e45b36eb561e` |
