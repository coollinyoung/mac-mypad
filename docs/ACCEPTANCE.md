# MyPad macOS 免啟用碼版 v1.0.62

**啟動失敗時，現在可以直接查看失敗步驟和處理建議。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## 啟動失敗自動診斷

按啟動後，展開「啟動診斷」，查看已等待秒數，以及教師主機、網卡與 IP、專屬網址、DNS 解析、公開憑證、HTTPS 連線和教師瀏覽器七項結果。遇到紅色叉號，先依下方提示處理。標示「未執行」的步驟尚未檢查。

- 等待 DNS 更新時可按「取消等待」。先核對網卡，重試會清除上次結果。遇到憑證警告請停止登入。
- 若看板仍在運作，只有瀏覽器尚未連線，請重新載入或按「開啟我的看板」，不用停板。瀏覽器連上後仍需完成登入。
- 需要協助時，按「複製診斷結果」。若無法自動複製，請手動複製已選取的文字。只提供版本、等待秒數、各步驟狀態與固定提示，不含 IP 位址、網址、帳號、邀請碼或原始錯誤，程式不會自動上傳。

## 複製與畫筆快捷鍵

若瀏覽器無法自動複製，AI 助手、簡報下載網址、分享邀請文字及看板連結會保留選取內容。依畫面提示完成複製即可。

| 開啟看板的裝置 | 複製已選取的內容 | 畫筆復原 | 畫筆重做 |
|---|---|---|---|
| Mac | ⌘C | ⌘Z | ⇧⌘Z（Shift + Command + Z） |
| Windows、Linux | Ctrl+C | Ctrl+Z | Ctrl+Y |
| iPhone、iPad、Android | 長按選取內容，再點「複製」 | 點「復原」 | 點「重做」 |

更新後從啟動程式重新開啟看板。已開著舊版看板的裝置請先保存編輯，再重新整理頁面。原教室專屬網址、使用者、看板、教材和備份均沿用。

## v1.0.62 建置與驗收

[GitHub Actions 51963756971](https://github.com/coollinyoung/mac-mypad/actions/runs/51963756971) 四項工作通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/991dce96781e639d9b6e9743564b6859269e2fec)。固定 Windows 參考環境 12 項、Mac 58 項、相容性 35 項，共 105 項通過，0 失敗、0 略過。另以五種 iPhone WebKit 設定完成 25 次模擬。

- MAC-16 新增三項測試。以 WebKit 及隔離的服務回覆檢查七項診斷、DNS 等待與取消、重試、瀏覽器狀態、複製與隱私。模擬連線遭拒和逾時，不改動正式 DNS。
- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.61。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.62-universal.dmg | `2ec4be0b393b1ca7fd3e2cc6e0b5c4261e3b63845071545711584e627e2a24ca` |
| MyPad-macOS-1.0.62-universal.dmg.sha256 | `ba25ec22a06fb2da4c3d6d9026da5165ca83cb40ac2168b5b4ab85db1e44c250` |
| Actions 通用映像 ZIP | `7a4e873f7a1fe19e053a81e5771591e6fb26e4f5c95af195d85275837d33b339` |
| mac-google-pad | `cfb194ea6f5729bda60609c6e477b778a261156a50da5b3e57cf5b075fbf8eb0` |
| mac-google-server | `e4aa2595fd8b6fc6320a29c1b613ba2e15c6577025895a469e39eefdfbd281c5` |
| mac-ntpc-pad | `b97ee744646ec33b43cb878aaaf7e0844ce2bb676e2b502bd4374038ad139bcc` |
| mac-ntpc-server | `e83a51a4b5dfa410fe5020433080fa414d6a3de2000a70514f48a70032bc1245` |
| windows-google-pad | `14f60abf34d175e8fc45386f924f1745779c9d40a728922f2205add676c8c97b` |
| windows-google-server | `d8ffc077ffe80b2a0b15aea4e216bc604fd17ba4d8f7717e52bcd11a42653b94` |
| windows-ntpc-pad | `6e1296c01157952730fd80bd81a876c42f05040ef4fb3d089664357457678c1c` |
| windows-ntpc-server | `cf197b27868e09c2f7f7ababc6adb0301af4d889f7a80d245c0e53bfeefbf934` |

## 正式發布與線上更新驗收

2026-12-26 發布 [v1.0.62 正式版](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.62)，標籤提交為 [f9acdbea25](https://github.com/coollinyoung/mac-mypad/tree/f9acdbea25c9858784062368671110d404bf0c83)。原網址與資料位置沿用。首次安裝與更新均維持 ad hoc 簽章，無 Developer ID、未經 Apple 公證。

從固定公開網址重新下載 4 個附件，共 541,088,859 位元組，檔案長度與 SHA-256 都符合建置產物。完整離線包另核對外部校驗檔、包內 6 項校驗及內附 DMG。發布前後比對 14 項公開程式與文件，提交後另回讀本紀錄。重複下載不另計附件數。

| 正式下載 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.62-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.62/MyPad-macOS-1.0.62-universal.dmg) | 270508958 | `2ec4be0b393b1ca7fd3e2cc6e0b5c4261e3b63845071545711584e627e2a24ca` |
| [MyPad-macOS-1.0.62-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.62/MyPad-macOS-1.0.62-universal.dmg.sha256) | 99 | `ba25ec22a06fb2da4c3d6d9026da5165ca83cb40ac2168b5b4ab85db1e44c250` |
| [MyPad-macOS-Offline-v1.0.62.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.62/MyPad-macOS-Offline-v1.0.62.zip) | 270579704 | `6711c68e84ecba2a55554370cb638aadc2d1f61e3715fcbd2e38a4c879cb6b08` |
| [MyPad-macOS-Offline-v1.0.62.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.62/MyPad-macOS-Offline-v1.0.62.zip.sha256) | 98 | `eced66ae053dda86a6617a71782e617cfbcc144b0be79f7788174edc8af9cca3` |

[發布後 GitHub Actions 51965417114](https://github.com/coollinyoung/mac-mypad/actions/runs/51965417114) 的 Intel 與 Apple Silicon 兩項工作均通過。兩種架構均從 v1.0.61 偵測 v1.0.62，下載正式 DMG，核對 SHA-256、隔離標記與 hdiutil 驗證，同版不再提示。另由舊版更新模組核對下載與快取重用，最新下載入口和固定版本的 DMG 與校驗檔一致。

本次驗收未覆蓋使用者的應用程式。真人與實機項目依上方 MAC-08 另列補測。
