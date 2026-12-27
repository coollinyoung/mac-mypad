# MyPad macOS 免啟用碼版 v1.0.69

## 畫筆、步驟與蓋章後，背景維持滿版

在內容較少的看板開啟「畫筆」，畫第一筆、放置步驟編號或蓋章時，背景會持續覆蓋整個視窗。按「復原」「重做」或「完成」後，底部也不會露出底色。

若筆跡超出視窗，仍可用「移動」捲動查看。既有背景、貼文及畫記都會保留，無須重新設定。更新完成後，請先儲存工作再重新整理原看板。

## AI 共用金鑰新增「查看 API 金鑰申請圖解」

教師開啟「功能與設定 → 看板工具 → AI 共用金鑰」，選 Gemini 或 OpenAI，按「查看 API 金鑰申請圖解」另開教學分頁。Gemini 從第 2 頁開始，OpenAI 從第 4 頁開始。切回原分頁即可繼續填寫或套用，已設定後也能查看。在同一分頁、同一看板與同一教師帳號下，AI 助教和 AI 學習評量共用這個設定。

兩個工具的「設定共用金鑰」都開啟同一個遮蔽欄位。金鑰只暫存在記憶體，切換服務或重新整理後須重新設定。請勿把金鑰貼到貼文、投影或傳給他人。設定時不呼叫模型，使用前請確認校方規範、預覽內容和費用。

[API 串接圖解 PDF](https://github.com/coollinyoung/mac-mypad/blob/v1.0.69/docs/MyPad-AI-API.pdf) · [操作說明](https://github.com/coollinyoung/mac-mypad/blob/v1.0.69/docs/AI-LEARNING.md) · [需求與驗收](https://github.com/coollinyoung/mac-mypad/blob/v1.0.69/docs/SDD.md)

## v1.0.69 建置與驗收

[GitHub Actions 52136551028](https://github.com/coollinyoung/mac-mypad/actions/runs/52136551028) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/c6ddcc0c3a65a7a13bf6642dc2a715f2edeee2f6)。

本版通過 151 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。通用 DMG、雙架構及 Windows 與 Mac 雙向還原由 GitHub Actions 驗證。INK-01 使用空白「向陽草丘」看板，核對首筆、步驟與蓋章。Chrome 和 WebKit 在 1080 像素高的視窗中維持滿版，並檢查底部像素、復原、重做、縮放視窗與捲動。另以觸控模擬檢查背景，儲存後從隔離資料重新載入確認畫記仍在。

另列真實 Gemini 與 OpenAI API 授權、評量與費用、成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。另測 Safari 授權、Apple Silicon 和 Intel 實機首次開啟與更新。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.69-universal.dmg | `aa3a66cc63730b4419dc42443500831526a0accec33b3c181f08a464c8b9fef8` |
| MyPad-macOS-1.0.69-universal.dmg.sha256 | `e3062028a41f12228a1cc1614670c13052051c302c95af9cd02b4d90470c34a2` |
| actions | `5b41e3dc917a4175d4442642c830240a51574f9af2e82c4f79fcc452b412a0ee` |
| windows-google-server | `9aef5ee28d36f605ba3688e4afa1df1827cf311b4ab34f87a05cbdfbe2f08b1a` |
| windows-google-pad | `c415b741384b754f3c915d49071fa35651651c81a5266e8a96c8ea01d70e8be3` |
| windows-ntpc-server | `50e874b3d8d48c597aa2201058c41ba943a59711302bd038dd359578bbbcfaf8` |
| windows-ntpc-pad | `7a2c31343304d9e21d70eebfed1c3e39d8221554c8e3d7eff47c58b8c1c873da` |
| mac-google-server | `b7df3bb99b0e766caacbb2cb2b46c5d8a608af03825e0ae469bc13f6d9292768` |
| mac-google-pad | `83c53f5fb7ed1302ae148eba257297d53a1e77d5b97e3b5ea0d9683dfd5b97e4` |
| mac-ntpc-server | `f084470a03454a4bcc334cef024b6f24b158b7750bfbb0bad98d3688395622d7` |
| mac-ntpc-pad | `1810a6879b014627ddc1a434b92e2650085a99b1622c6eda1e7a0e67840c7410` |

## 正式發布後的公開下載及更新驗收

公開回讀 12 個異動檔案。透過公開網址下載 [v1.0.69](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.69) 的 4 個附件，共 542,963,895 位元組。逐檔比對大小及 SHA-256，核對固定與 latest 的 DMG 及校驗檔，完整離線包內 11 份檔案相符。

[發布後驗收 52138330626](https://github.com/coollinyoung/mac-mypad/actions/runs/52138330626) 在 Apple Silicon 與 Intel 均檢查 v1.0.68 → v1.0.69、同版不重複提示、公開下載、SHA-256、隔離標記及映像檔驗證。另在隔離目錄測過下載及快取。未經 Apple 公證，真人和實機另列補測。

| 檔案 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.69-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.69/MyPad-macOS-1.0.69-universal.dmg) | 270542814 | `aa3a66cc63730b4419dc42443500831526a0accec33b3c181f08a464c8b9fef8` |
| [MyPad-macOS-1.0.69-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.69/MyPad-macOS-1.0.69-universal.dmg.sha256) | 99 | `e3062028a41f12228a1cc1614670c13052051c302c95af9cd02b4d90470c34a2` |
| [MyPad-macOS-Offline-v1.0.69.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.69/MyPad-macOS-Offline-v1.0.69.zip) | 272420884 | `93376548a352f1a2c51c0108074a39eeb6e0cd911cc6cc2ba8b72930165b6f7d` |
| [MyPad-macOS-Offline-v1.0.69.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.69/MyPad-macOS-Offline-v1.0.69.zip.sha256) | 98 | `3ec02d7cc433e4983d017f44d4d42215d7f4e5f4a55e413958ab76abbdeb3920` |
