# MyPad macOS 免啟用碼版 v1.0.63

**看板運作中改選網卡後，會自動重新驗證並恢復連線。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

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

## v1.0.63 建置與驗收

[GitHub Actions 51980453879](https://github.com/coollinyoung/mac-mypad/actions/runs/51980453879) 四項工作通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/cf48d3b5c3ffacee1d37474956ce8fe4458d2dac)。固定 Windows 參考環境 12 項、Mac 61 項、相容性 35 項，共 108 項通過，0 失敗、0 略過。另以五種 iPhone WebKit 設定完成 25 次模擬。

- MAC-11 新增三項換卡測試，核對唯一已驗證的替代卡、瀏覽器選擇、僅掃碼時不開頁、取消及網址不符時停止。
- MAC-16 回歸驗證。以 WebKit 及隔離的服務回覆檢查七項診斷、DNS 等待與取消、重試、瀏覽器狀態、複製與隱私。模擬連線遭拒和逾時，不改動正式 DNS。
- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.62。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.63-universal.dmg | `7fe621faed80108a30add3e8878a560b15c313a456ebf566f58ed3ccdacba8ef` |
| MyPad-macOS-1.0.63-universal.dmg.sha256 | `f382d685a39dd23417a7d88b7a4af7ed92f8a015156e9d9cda1db3da2bf301d1` |
| Actions 通用映像 ZIP | `645d4aae418f7670d27dc20265dc1f721f04ca57bf4c846b2f656384db89f8be` |
| mac-google-pad | `d4f767357803b804af3cac4339f53310014e8dc53a3a6f204eb1408940070c57` |
| mac-google-server | `b26de619817817d6c4d88c752c1db11d9dbe7cf9c4fc75b9f938216125f43e07` |
| mac-ntpc-pad | `5ef694da403d615b430f4e230b21a32541af787e2cecc09c05afafbdfe019a83` |
| mac-ntpc-server | `154edb24b72ebccb93a4e311d4f14c801ae004ef19dc71ea030dd3c2248d57b5` |
| windows-google-pad | `8a7d08c7d2d6d978ede1c002eb7a0a7e2aee38208026a7cc83d2bd088bb8cce7` |
| windows-google-server | `43252dc3628813c734a58fb7e1b9e0aded173a02596c1cd1b87f4c72de8ed2df` |
| windows-ntpc-pad | `8293cafb18c1f1add4f929750e1ad5609682221ca169fea23951ea5ef738a038` |
| windows-ntpc-server | `34b35f383efbf475ada96267cad29a3714cc77c559e30706eafd189847a3e109` |

## 正式發布與線上更新驗收

2026-12-27（臺灣時間）已發布 [v1.0.63](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.63)，標籤提交 `97238d1d0b159c6bfc607a309ab1ec7da68d21ed`。本段為發布後回讀，離線包保留建置時的驗收紀錄。

- MAC-11 換卡恢復與 MAC-16 啟動診斷均納入驗證。看板運作中改選網卡後，MyPad 會重新驗證並恢復連線。原卡離線時，只自動切換到本次執行中唯一已驗證且硬體相符的替代網卡。無法判定時，請按「重新偵測」再選卡。
- 以未登入方式回讀 15 份發布檔案，提交後另核對這份紀錄。實際下載 4 個不同附件，共 541,076,029 位元組。下列檔案逐一比對大小與 SHA-256，離線包內 6 項也全部相符。另核對 Latest 的通用 DMG 與其校驗檔，不重複計數。
- [發布後更新測試](https://github.com/coollinyoung/mac-mypad/actions/runs/51981876815) 在 Intel、Apple Silicon 皆通過。v1.0.62 能偵測並下載 v1.0.63，檢查 SHA-256、隔離屬性及 hdiutil 映像驗證。另測更新快取重用，v1.0.63 不重複提示。
- 通用 DMG 維持臨時簽章，無 Developer ID，未經 Apple 公證。首次安裝請按說明核對來源與雜湊。真人登入、實機換卡與 DNS、受管 iPad、Safari Drive 授權、雲端備份及兩種 Mac 實機安裝升級仍待補測。未操作正式教室、學生帳號或正式資料。

| 下載 | 位元組 | SHA-256 |
| --- | ---: | --- |
| [MyPad-macOS-1.0.63-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-1.0.63-universal.dmg) | 270500831 | `7fe621faed80108a30add3e8878a560b15c313a456ebf566f58ed3ccdacba8ef` |
| [MyPad-macOS-1.0.63-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-1.0.63-universal.dmg.sha256) | 99 | `f382d685a39dd23417a7d88b7a4af7ed92f8a015156e9d9cda1db3da2bf301d1` |
| [MyPad-macOS-Offline-v1.0.63.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-Offline-v1.0.63.zip) | 270575001 | `3f6a80f5ed3a8f2b24c3e8f5404a896dfbf825b19cc7233a65fb432938764386` |
| [MyPad-macOS-Offline-v1.0.63.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.63/MyPad-macOS-Offline-v1.0.63.zip.sha256) | 98 | `cb127a833584823c8a8696138361c87445bbbe79f98eb51ec935fe9589253f17` |
