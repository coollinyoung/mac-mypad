# MyPad macOS 免啟用碼版 v1.0.67

## AI 共用金鑰單一欄位

教師開啟「功能與設定 → 看板工具 → AI 共用金鑰」，選 Gemini 或 OpenAI，貼上該服務的 API 金鑰並套用。在同一分頁、同一看板與同一教師帳號下，AI 助教和 AI 學習評量共用這個設定。

兩個工具的「設定共用金鑰」都開啟同一個遮蔽欄位。金鑰只暫存在記憶體，切換服務或重新整理後須重新設定。請勿把金鑰貼到貼文、投影或傳給他人。設定時不呼叫模型，使用前請確認校方規範、預覽內容和費用。

[API 串接圖解 PDF](https://github.com/coollinyoung/mac-mypad/blob/v1.0.67/docs/MyPad-AI-API.pdf) · [操作說明](https://github.com/coollinyoung/mac-mypad/blob/v1.0.67/docs/AI-LEARNING.md) · [需求與驗收](https://github.com/coollinyoung/mac-mypad/blob/v1.0.67/docs/SDD.md)

## v1.0.67 建置與驗收

[GitHub Actions 52092723998](https://github.com/coollinyoung/mac-mypad/actions/runs/52092723998) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/535e0223ca9da179564d445e56c515f637ee0ecf)。

本版通過 149 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。通用 DMG、雙架構及 Windows 與 Mac 雙向還原由 GitHub Actions 驗證。ACT-08 以合成資料和模擬回覆驗證共用金鑰設定、工具切換與清除，未使用真實 API 金鑰。

另列真實 Gemini 與 OpenAI API 授權、評量與費用、成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。另測 Safari 授權、Apple Silicon 和 Intel 實機首次開啟與更新。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.67-universal.dmg | `c8bdaf17f018d1753f4a89c38e41c275d56621b2160489566b2dd1e147f98abc` |
| MyPad-macOS-1.0.67-universal.dmg.sha256 | `ff18e276a2c4bde3798dda9264662a3d9b8f20d7184aa933db239708e44e1141` |
| actions | `2e12ee9b2fd718ec22ec86332331430eba9797be8c646ecd35cb967426b5a949` |
| windows-google-server | `08786cf8fe8fd8152e9ff5ad73423e9fed12db5f3510f2a98b3eb63907b194c7` |
| windows-google-pad | `46a68370f11d75eebd078193285303ed746c1aa01f39f452df21a6dc12c18d13` |
| windows-ntpc-server | `9175e2f22dc3a98bd38b9b0fbaf9d4d7c12316ee21b89b4af6843c76da25e6d0` |
| windows-ntpc-pad | `7e0acb067b2f653d620cb7a697272a9d744c84c5ef045eae4e4791022793bb43` |
| mac-google-server | `422009fb445abfade20b57d451b59bd1f89122683b28430e42f2a288941a24e6` |
| mac-google-pad | `72790bde46a33b580a17684c4ec4c773748981fe436686a8bdeef27111504fce` |
| mac-ntpc-server | `bb9eec69876a236ed43e1b2089888ba34a0189b2f3e033960b37b23a2505dabd` |
| mac-ntpc-pad | `46d346c246a904bfc18f838f4c480d2d3bba0056a0a9afa02e1baf9a16cee1b3` |
