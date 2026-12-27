# MyPad macOS 免啟用碼版 v1.0.65

**學生參與統計。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## 學生參與統計

教師開啟「功能與設定」→「看板工具」→「學生參與統計」，即可查看全班的貼文、便利貼、按讚、留言及收到的讚與留言。零參與的學生也會列出。

停在數字上預覽明細，點選可定位原貼文、回覆或便利貼。觸控裝置先點數字，再選「查看原文」。可依姓名、組別或次數排序，依欄位、活動、指定貼文和表情篩選。

按「匯出 Excel」下載統計、明細與範圍。投影前先開啟「匿名投影」，只顯示代號與數字，匯出也會隱藏姓名、組別和原文。報表限授課與協同教師查閱，按「重新整理」可更新資料。

## v1.0.65 建置與驗收

[GitHub Actions 52069382195](https://github.com/coollinyoung/mac-mypad/actions/runs/52069382195) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/726f1983ff48bcea98115ba6f5007bb18772e268)。

本版通過 133 項自動測試，0 失敗、0 略過。另通過五組 iPhone WebKit 共 25 次模擬。本機套件 73 項、相容性 35 項、組裝後看板 25 項。ACT-07 涵蓋同名分辨與零參與、給出及收到的互動、篩選與排序、明細與原文定位、匿名投影及 Excel 匯出。每版另驗證 Chrome 7 個及 WebKit 觸控 6 個操作，核對 4 份 Excel 的數值、明細、文字安全和匿名欄位。

另列成人教師真人登入、校內受管 iPad、實機安裝與升級、Excel 開檔、跨裝置同步、Drive 真人授權及雲端備份還原。只用隔離教室，不測正式學生或既有部署。另測校內換卡、DNS 與公開憑證。

- MAC-11 換卡回歸測試，核對唯一已驗證的替代卡、瀏覽器選擇、僅掃碼時不開頁、取消及網址不符時停止。
- MAC-16 回歸驗證。以 WebKit 及隔離的服務回覆檢查七項診斷、DNS 等待與取消、重試、瀏覽器狀態、複製與隱私。模擬連線遭拒和逾時，不改動正式 DNS。
- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.64。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

另測 Safari 與 Chrome 實體裝置關閉分頁、重新整理、取消與附件保留。

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。


### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.65-universal.dmg | `d3e7134be4bb13a2b0931979cf998c97affc419525248e813f4d580f6564bedf` |
| MyPad-macOS-1.0.65-universal.dmg.sha256 | `1ed9c80b22577b80c32f767ff7a72a2c062882c03692e40e54146c1fa6105f73` |
| actions | `6f7ccb0f87ac97e1ed0a9ce5f1d702203936e2370bcc2e8619dd1d56322a6605` |
| windows-google-server | `63397d08c7e59c011ea9e163d1f16508c33bdbd84b64018a02c9dc5228764673` |
| windows-google-pad | `7521a3de58897718d26246adbed54bc7d4b295c407bc5cf1afa91e3722ffc5d5` |
| windows-ntpc-server | `eba28dc6b79aa594a9194f3fe1700855f3829294ddba1c3bfdf5480082f0ec27` |
| windows-ntpc-pad | `63e93c45479a6e4fb4c71de1372657790f141b858209a037f2f7ad337452322c` |
| mac-google-server | `2654e75a31fb4777ef6006bdb54f54fa18af0ed84791d914687aa30777de78c1` |
| mac-google-pad | `3d832917683143bae62a0419c33eb613281a0c4d603360ac83d357f22ce766f4` |
| mac-ntpc-server | `8a809bd1d907e1acb76ebeb0bae798301a5fa34bdf03081812609cc0d1d96e5d` |
| mac-ntpc-pad | `39fcd8140519cb477452b244db9a37e59a3629c781b63d18067b797c69631bb0` |

## 正式發布後的公開下載及更新驗收

自 https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.65 匿名下載四個附件，逐檔核對大小與 SHA-256。另比對 latest 與固定網址的 DMG 和校驗檔，19 個建置與發布檔案已公開回讀。

| 下載檔 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-Offline-v1.0.65.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.65/MyPad-macOS-Offline-v1.0.65.zip) | 270,609,718 | `a88a389534d911d2bb7e350f0221f9c3f03eca764be29a24777bc6fa7b887551` |
| [MyPad-macOS-1.0.65-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.65/MyPad-macOS-1.0.65-universal.dmg.sha256) | 99 | `1ed9c80b22577b80c32f767ff7a72a2c062882c03692e40e54146c1fa6105f73` |
| [MyPad-macOS-Offline-v1.0.65.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.65/MyPad-macOS-Offline-v1.0.65.zip.sha256) | 98 | `5a30a324df74a11980d62400deeb8801f8d5b952e89c37f728a402391a7af8e0` |
| [MyPad-macOS-1.0.65-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.65/MyPad-macOS-1.0.65-universal.dmg) | 270,525,660 | `d3e7134be4bb13a2b0931979cf998c97affc419525248e813f4d580f6564bedf` |

離線包內 7 份檔案逐檔驗證通過，包含同一份通用 DMG、校驗檔、操作說明、SDD、驗收紀錄和統計指南。

[發布後雙架構檢查](https://github.com/coollinyoung/mac-mypad/actions/runs/52071067779) 通過。Apple Silicon、Intel 均偵測到 v1.0.64 → v1.0.65，驗證公開更新的 SHA-256、隔離標記與映像檔。本機隔離驗證下載與校驗、快取重用及同版不重複提示。未在教師電腦上覆蓋安裝，未經 Apple 公證，真人及實機補測維持上列範圍。
