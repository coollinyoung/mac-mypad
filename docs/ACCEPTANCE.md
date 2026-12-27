# MyPad macOS 免啟用碼版 v1.0.64

**尚未儲存內容的離開提醒。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## 尚未儲存內容的離開提醒

貼文還沒發布、附件尚未上傳，或留言、白板和活動內容還沒儲存時，離開看板前會提醒。按「取消」可留在原畫面繼續編輯。

縮小貼文框可保留草稿。儲存失敗時仍會提醒，儲存成功或復原原文後不再提醒。重新整理、關閉分頁時由瀏覽器決定是否顯示警告，手機強制關閉可能無法提醒。未上傳的附件離開後可能要重新選取，請先確認送出成功。

## 教師換網卡後自動恢復連線

看板運作中改選網卡後，MyPad 會重新驗證並恢復連線。原卡離線時，只自動切換到本次執行中唯一已驗證且硬體相符的替代網卡。無法判定時，請按「重新偵測」再選卡。

沿用原專屬網址及資料。切換會更新公開 DNS 中的 IP，核對原網址、網卡、DNS、Let’s Encrypt 公開憑證及 HTTPS 後才發出新邀請。教師權限仍依有效登入帳號及各看板授權，學生須重掃新 QR 碼。取消等待或停止看板後不會自行重開。

若先前指定 Safari 或 Chrome，驗證通過後會嘗試用原瀏覽器開啟。若只啟動並產生 QR 碼，恢復後也只顯示新碼。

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

## v1.0.64 建置與驗收

[GitHub Actions 52048157652](https://github.com/coollinyoung/mac-mypad/actions/runs/52048157652) 四項工作通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/72e1d53572dd578bf2ac0950c4b5d3325ee2fc41)。固定 Windows 參考環境 12 項、Mac 66 項、相容性 35 項，共 113 項通過，0 失敗、0 略過。另以五種 iPhone WebKit 設定完成 25 次模擬。

- PST-01 五項離開保護測試。另以組裝後的看板完成 Chrome 41 項及 iPhone WebKit 模擬 40 項檢查，涵蓋儲存失敗、取消及避免重複詢問。
- MAC-11 換卡回歸測試，核對唯一已驗證的替代卡、瀏覽器選擇、僅掃碼時不開頁、取消及網址不符時停止。
- MAC-16 回歸驗證。以 WebKit 及隔離的服務回覆檢查七項診斷、DNS 等待與取消、重試、瀏覽器狀態、複製與隱私。模擬連線遭拒和逾時，不改動正式 DNS。
- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.63。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.64-universal.dmg | `064ef0c041cf9278873d841e8fd129f708c3e24d6204b77c1138e12085033c12` |
| MyPad-macOS-1.0.64-universal.dmg.sha256 | `b7096f632b931755c86c0d32cd756ef9705ede4d9aa0b8a18f294821099029d6` |
| Actions 通用映像 ZIP | `8dec7ce71b9d92a8ff91e896c59d9aeb1f5913e46cea70a2f5d931379b379312` |
| mac-google-pad | `358c1359a1120ef1e152ed01ffdffbc49614707dd29c682cbcfbefba701f7d57` |
| mac-google-server | `7178922a5705e24a226c7a0461ea44b972da73f08d7b217d7d854c2a6ce4eb7d` |
| mac-ntpc-pad | `31d96fdc03158cc44a139e52c0449aadd126ae34a485f9775c5dbca3597ecafb` |
| mac-ntpc-server | `7590c3480810b92af3164a732820d859cb9b3efbaa6eda334f2c7d0ccb9ff4f1` |
| windows-google-pad | `71f945e68347fc7eefee737dcbcb6975da8ce234fff751e5a3573ea562412ea8` |
| windows-google-server | `c0ee4876367d51b0e612b6c989d8fa616f2560dad84aa6acebb20da0f756775d` |
| windows-ntpc-pad | `15d08a24a75097e5f98af81318e5a38f8f22bf1698517a44284d76ed456c184e` |
| windows-ntpc-server | `560b083801ac55b0366208e5a4aa2fb69276034cd2ce692f5fe66651768eb6f1` |

## 正式發布後的公開下載及更新驗收

2026-12-27 已從 [v1.0.64 正式版](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.64) 逐一下載 4 個附件，共 541,054,209 位元組。全部回應 HTTP 200，位元組數及 SHA-256 與發布檔一致。另核對 latest 的通用 DMG 及校驗檔。離線包中 6 個檔案通過內部校驗，另依發布提交核對 15 個公開檔案。

| 附件 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.64-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.64/MyPad-macOS-1.0.64-universal.dmg) | 270,488,602 | `064ef0c041cf9278873d841e8fd129f708c3e24d6204b77c1138e12085033c12` |
| [MyPad-macOS-1.0.64-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.64/MyPad-macOS-1.0.64-universal.dmg.sha256) | 99 | `b7096f632b931755c86c0d32cd756ef9705ede4d9aa0b8a18f294821099029d6` |
| [MyPad-macOS-Offline-v1.0.64.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.64/MyPad-macOS-Offline-v1.0.64.zip) | 270,565,410 | `88b209087f57846a3bfed1ac8ef43a4ffe8dcc1a7b455743eefd75936e0ce366` |
| [MyPad-macOS-Offline-v1.0.64.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.64/MyPad-macOS-Offline-v1.0.64.zip.sha256) | 98 | `bd33d7c3e7aed1b9183fef2a84591aadccccff9500408f7c61f65e1dd05f360e` |

[發布後驗收 52049997257](https://github.com/coollinyoung/mac-mypad/actions/runs/52049997257) 的 Apple Silicon、Intel 兩項工作通過。兩種架構均驗證 v1.0.63 可取得 v1.0.64，下載後核對 SHA-256、隔離標記與映像，且同版不再提示更新。此版本仍採 ad hoc 簽章，未經 Apple 公證。

真人登入、受管 iPad、實機安裝、升級、Safari 關閉分頁及重新整理、Google Drive 授權、備份還原和校園換卡另列補測。瀏覽器可能限制原生提醒，關閉分頁前仍請先確認儲存成功。
