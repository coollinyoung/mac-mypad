# MyPad macOS 免啟用碼版 v1.0.66

**AI 學習評量與 AI 即時學習引導。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## AI 學習評量與 AI 即時學習引導

教師從「功能與設定」→「看板工具」→「學生參與統計」開啟「AI 學習評量」。設定學習目標、選擇作品，預覽送出內容後再執行。模型預設關閉，使用外部模型會傳送預覽文字，請先依校方規範核對資料與費用。

檢視每件作品的 1～10 分建議、總評語與異常標記。教師可定位原文、調整分數、確認或撤回，選擇只給學生本人查看。修改後重新讀取並重評，可匯出 Excel。缺乏評分依據時請人工檢視。

「即時學習引導」預設為課後分析。可改為溫和提醒或提醒並列入教師檢視。送出前只用裝置上的規則提醒，不外送草稿，學生可修改或照常送出。標記供教師覆核，請勿直接用來處分學生。

[教師操作說明](https://github.com/coollinyoung/mac-mypad/blob/v1.0.66/docs/AI-LEARNING.md)

## 學生參與統計

教師開啟「功能與設定」→「看板工具」→「學生參與統計」，即可查看全班的貼文、便利貼、按讚、留言及收到的讚與留言。零參與的學生也會列出。

停在數字上預覽明細，點選可定位原貼文、回覆或便利貼。觸控裝置先點數字，再選「查看原文」。可依姓名、組別或次數排序，依欄位、活動、指定貼文和表情篩選。

按「匯出 Excel」下載統計、明細與範圍。投影前先開啟「匿名投影」，只顯示代號與數字，匯出也會隱藏姓名、組別和原文。報表限授課與協同教師查閱，按「重新整理」可更新資料。

## v1.0.66 建置與驗收

[GitHub Actions 52079034457](https://github.com/coollinyoung/mac-mypad/actions/runs/52079034457) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/064eae01f399afaace11806814f3b7e761895015)。

本版通過 145 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。本機套件 85 項、相容性 35 項、組裝後看板 25 項。ACT-08 以合成資料及模擬模型驗證權限、資料預覽、分項計分、標記、教師覆核、撤回、重評、提醒及匯出。每版另檢查 Chrome 和 WebKit 觸控各 11 個操作，驗證 2 份 Excel 的內容及公式安全。

另列真實模型評量與費用、成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。

- MAC-11 換卡回歸測試，核對唯一已驗證的替代卡、瀏覽器選擇、僅掃碼時不開頁、取消及網址不符時停止。
- MAC-16 回歸驗證。以 WebKit 及隔離的服務回覆檢查七項診斷、DNS 等待與取消、重試、瀏覽器狀態、複製與隱私。模擬連線遭拒和逾時，不改動正式 DNS。
- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.65。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。


### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.66-universal.dmg | `5c726c1d82d0c5c8b7cb4890288fc6892eebcee0dec6aa89d9abb26e06a0410f` |
| MyPad-macOS-1.0.66-universal.dmg.sha256 | `00df89a822ac4f14433694645063ebd284ee1fd4ee54823ce55973fdfb7ccf23` |
| actions | `164aec0ebffa633c22e5cd86d402878687b04b51cbe60b589dc829d5da692452` |
| windows-google-server | `e14a808cd1c6f78e8d250afbfcf7dada77ded4da2ac85f1b9c75e81177e5cb2a` |
| windows-google-pad | `35943cf62168321f53d913bceaa242742e8facae2feaf61ae5b27e5f0b91103d` |
| windows-ntpc-server | `9d84ffbfc8cd76dbc1c9cfcded43212b4c0f48c0493ad223b1dcd2398d3edcdb` |
| windows-ntpc-pad | `cc52273b397a622d6da543416bdfaa0f401bbbf1e0f54d492e04baf284582547` |
| mac-google-server | `567e94240d8b197d3e5ca10f24d7ea3f51415d88254df392e2c9621e23473e5b` |
| mac-google-pad | `ad8778c9b0e7fcf253b195774c10a1beecd5de909bf5b635bc6dbbd45c0a96e3` |
| mac-ntpc-server | `786cfe63e32cf903950063a892dadd98657c4b3ad9deb70826a86e782a5dedd9` |
| mac-ntpc-pad | `c9aafdfa1a93397950db12bf00b53004f6117a8c4aa401d81e640376934a28d5` |

## 正式發布後的公開下載及更新驗收

自 https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.66 匿名下載四個附件，逐檔核對大小與 SHA-256。另比對 latest 與固定網址的 DMG 和校驗檔，22 個建置與發布檔案已公開回讀。

| 下載檔 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.66-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.66/MyPad-macOS-1.0.66-universal.dmg.sha256) | 99 | `00df89a822ac4f14433694645063ebd284ee1fd4ee54823ce55973fdfb7ccf23` |
| [MyPad-macOS-Offline-v1.0.66.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.66/MyPad-macOS-Offline-v1.0.66.zip.sha256) | 98 | `696592d280c3dd9c70448a4ad47efa50e30aa2f5d5251a678ae7ccbb1f945aaa` |
| [MyPad-macOS-1.0.66-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.66/MyPad-macOS-1.0.66-universal.dmg) | 270,573,930 | `5c726c1d82d0c5c8b7cb4890288fc6892eebcee0dec6aa89d9abb26e06a0410f` |
| [MyPad-macOS-Offline-v1.0.66.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.66/MyPad-macOS-Offline-v1.0.66.zip) | 270,670,855 | `0539f5453aa7e6278941da4ab5242a73cd0175ea906af9576dc9fe535ebadc40` |

離線包內 8 份檔案逐檔驗證通過，包含同一份通用 DMG、校驗檔、操作說明、SDD、驗收紀錄、統計與評量指南。

[發布後雙架構檢查](https://github.com/coollinyoung/mac-mypad/actions/runs/52080100059) 通過。Apple Silicon、Intel 均偵測到 v1.0.65 → v1.0.66，驗證公開更新的 SHA-256、隔離標記與映像檔。本機隔離驗證下載與校驗、快取重用及同版不重複提示。未在教師電腦上覆蓋安裝，未經 Apple 公證，真人及實機補測維持上列範圍。
