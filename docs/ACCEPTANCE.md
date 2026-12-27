# MyPad macOS 免啟用碼版 v1.0.68

## AI 共用金鑰新增「查看 API 金鑰申請圖解」

教師開啟「功能與設定 → 看板工具 → AI 共用金鑰」，選 Gemini 或 OpenAI，按「查看 API 金鑰申請圖解」另開教學分頁。Gemini 從第 2 頁開始，OpenAI 從第 4 頁開始。切回原分頁即可繼續填寫或套用，已設定後也能查看。在同一分頁、同一看板與同一教師帳號下，AI 助教和 AI 學習評量共用這個設定。

兩個工具的「設定共用金鑰」都開啟同一個遮蔽欄位。金鑰只暫存在記憶體，切換服務或重新整理後須重新設定。請勿把金鑰貼到貼文、投影或傳給他人。設定時不呼叫模型，使用前請確認校方規範、預覽內容和費用。

[API 串接圖解 PDF](https://github.com/coollinyoung/mac-mypad/blob/v1.0.68/docs/MyPad-AI-API.pdf) · [操作說明](https://github.com/coollinyoung/mac-mypad/blob/v1.0.68/docs/AI-LEARNING.md) · [需求與驗收](https://github.com/coollinyoung/mac-mypad/blob/v1.0.68/docs/SDD.md)

## v1.0.68 建置與驗收

[GitHub Actions 52096902035](https://github.com/coollinyoung/mac-mypad/actions/runs/52096902035) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/950f7d0e3bd21b6583884d9a70c3338a37e0ea2c)。

本版通過 150 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。通用 DMG、雙架構及 Windows 與 Mac 雙向還原由 GitHub Actions 驗證。ACT-08 驗證圖解另開分頁、依服務定位及保留輸入。以合成資料和模擬回覆驗證共用金鑰設定、工具切換與清除，未使用真實 API 金鑰。

另列真實 Gemini 與 OpenAI API 授權、評量與費用、成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。另測 Safari 授權、Apple Silicon 和 Intel 實機首次開啟與更新。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.68-universal.dmg | `1dee276b59981678016256509b39ce92c2c9ae5e41b53261db6ab07c35540c9d` |
| MyPad-macOS-1.0.68-universal.dmg.sha256 | `35827447604ef66fbdc2c82222c3287f72bd24f4de96a31936038e75e1bd9504` |
| actions | `a69986e559d921b26df9f8462baeb4ce46f0368cc4980b894cd569b74b1019ac` |
| windows-google-server | `e04ea26d0c03a55cf10f4307387c0b479ff1cf5b8601565b058f1c12f2fe7ee5` |
| windows-google-pad | `b47bef7152e43d306ec4bb9acfbf117305a3188f4e6c1b931474b203daa08e3d` |
| windows-ntpc-server | `d243d7ab1b71fdc9d55d4dbd103532f6515606d7c674b2b4befbf77d0f73decf` |
| windows-ntpc-pad | `9e8707d93b3766f1b593d2e856283647611a0d229803098ff69f6cbf8fd69295` |
| mac-google-server | `05a1a337e8444aec522dea1d100aa3bca1ea55ebed7d4346eb2e95c9ea58b030` |
| mac-google-pad | `361ea98999f6a4bb45c2fd3f954ddee0718c8ca3251ea748dddc817895143830` |
| mac-ntpc-server | `4c2831cc5b29e90f8567ef6890d38cfd4ae642e83f5b48b3567dbb1408b59316` |
| mac-ntpc-pad | `adfb7f075bf143e4dabd2b3074c6f76937ff0443260e1d5e0e12a1e05ec9b5e2` |

## 正式發布後的公開下載及更新驗收

[正式版](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.68) 四項附件均經匿名 HTTPS 回下載，大小和 SHA-256 相符。另核對 latest 和固定網址的 DMG 及校驗檔。離線包內 11 項校驗通過。驗證 [發布提交](https://github.com/coollinyoung/mac-mypad/tree/d5ecb83c8757923564f8664cc74e46308e102c4a) 異動的 15 個公開檔案，包含操作說明、研習圖解與 PDF。以組裝後的 Mac 看板在隔離桌面瀏覽器開啟正式圖解 5 次，確認章節、原分頁輸入與來源隔離，另完成 15 次本機圖解檢查。

[發布後 Actions](https://github.com/coollinyoung/mac-mypad/actions/runs/52098303878) 在 arm64 和 x64 都實測從 v1.0.67 下載 v1.0.68，驗證 SHA-256、隔離標記與 hdiutil，同版不重複更新。另以 v1.0.67 的更新程式隔離驗證新版偵測、實際下載、摘要、快取與同版不重複提示。後者模擬隔離標記，未覆蓋安裝。

| 下載 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.68-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.68/MyPad-macOS-1.0.68-universal.dmg.sha256) | 99 | `35827447604ef66fbdc2c82222c3287f72bd24f4de96a31936038e75e1bd9504` |
| [MyPad-macOS-Offline-v1.0.68.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.68/MyPad-macOS-Offline-v1.0.68.zip) | 272410774 | `744e573764d77ecb0fdc95dbc475e45c985e9101b4182c99a6df50bcefa39aa5` |
| [MyPad-macOS-Offline-v1.0.68.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.68/MyPad-macOS-Offline-v1.0.68.zip.sha256) | 98 | `6e37df9dc5f7e1c5de25b0ee5039347f89e67ed5a1a0220acfeaf0beeb81048d` |
| [MyPad-macOS-1.0.68-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.68/MyPad-macOS-1.0.68-universal.dmg) | 270535848 | `1dee276b59981678016256509b39ce92c2c9ae5e41b53261db6ab07c35540c9d` |
