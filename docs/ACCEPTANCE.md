# MyPad macOS 免啟用碼版 v1.0.61

**看板現在會依您手上的裝置顯示快捷鍵。** Apple Silicon 和 Intel 共用同一份通用安裝檔，最低系統設定為 macOS 13。

**未經 Apple 公證。** 本版採 ad hoc 簽章，未使用 Developer ID。首次開啟時可能出現「Apple 無法驗證 MyPad」。請先核對下載來源、SHA-256 及學校管理政策。檔案損毀、惡意軟體警告或管理政策阻擋時請停止安裝。請勿停用 Gatekeeper 或移除隔離標記。[Apple 安全提示說明](https://support.apple.com/zh-tw/102445)

## 複製與畫筆快捷鍵

若瀏覽器無法自動複製，AI 助手、簡報下載網址、分享邀請文字及看板連結會保留選取內容。依畫面提示完成複製即可。

| 開啟看板的裝置 | 複製已選取的內容 | 畫筆復原 | 畫筆重做 |
|---|---|---|---|
| Mac | ⌘C | ⌘Z | ⇧⌘Z（Shift + Command + Z） |
| Windows、Linux | Ctrl+C | Ctrl+Z | Ctrl+Y |
| iPhone、iPad、Android | 長按選取內容，再點「複製」 | 點「復原」 | 點「重做」 |

更新後從啟動程式重新開啟看板。已開著舊版看板的裝置請先保存編輯，再重新整理頁面。原教室專屬網址、使用者、看板、教材和備份均沿用。

## v1.0.61 建置與驗收

[GitHub Actions 51946061584](https://github.com/coollinyoung/mac-mypad/actions/runs/51946061584) 四項工作通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/ec6cbdbd8f654d939c5c74b467b199d1bb1d95a2)。固定 Windows 參考環境 12 項、Mac 55 項、相容性 35 項，共 102 項通過，0 失敗、0 略過。另以五種 iPhone WebKit 設定完成 25 次模擬。

- MAC-15 測試組裝後的看板。模擬 Mac、Windows 和 iPad，檢查四種複製失敗提示、選取範圍、焦點與成功複製。畫筆測試涵蓋實際傳送鍵盤事件及模擬觸控操作。保留原本的啟動器快捷鍵及 MAC-12 斷線狀態處理。
- Apple Silicon 與 Intel 驗證同一份通用 DMG 的 SHA-256、掛載、雙架構、ad hoc 簽章結構、版本、啟動、重啟、說明及模擬還原。MAC-14 保留由 macOS 接收 Google Drive 授權結果的流程。建置階段兩個架構下載檢查的當時正式版為 v1.0.60。
- Windows 和 Mac 各用 Google 與新北合成帳號產生整機及單板備份，由另一平台驗證還原，共 8 份 ZIP。下載建置產物後逐一重算校驗值。
- [公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 另記發布後的附件下載與線上更新結果。

## 另列真人與實機補測

MAC-08 乾淨 Apple Silicon、Intel 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 與 Chrome 的實體鍵盤及剪貼簿、受管 iPad Safari 成人教師 Google 和新北雙登入、校內換卡與斷網、DNS 更新與憑證簽發續期、Safari 真人授權與撤銷、雲端備份上傳及還原仍待驗證。只用隔離測試教室，不操作正式學生或原教室。

### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.61-universal.dmg | `7af06f7b0cea34a5a477e07610113befc49759123b98597c825162fa62c67386` |
| MyPad-macOS-1.0.61-universal.dmg.sha256 | `4ab711b0113cf117afee0caedcb745b144227a0d7ef43ee18878bf458a9e3c93` |
| Actions 通用映像 ZIP | `680716b4049395df57da4f862ae0b3764ba0bfff1641886031d7902113fd4820` |
| mac-google-server | `7397bd78f6fdf68db310e889769b714fc02500bd5d2d17f0ba2196325a5e0f48` |
| mac-google-pad | `d78e355bc903467d09d726444297934528930724443fae62ac72c039992be8ec` |
| mac-ntpc-server | `489729400333a91d0d46bac285260a3721bb5161a890bd926ff113749080f09e` |
| mac-ntpc-pad | `1d19d08dbbab20ca4450ce8c023c59e76d5e745ca7a7a6784c9fb66aedafed6f` |
| windows-google-server | `d4a4b8724eb02a6494a6b9049bb72bcff388a237b1905735898f9084991eeab3` |
| windows-google-pad | `c9709d421eecfb77392d7926fcadd188d5193910e7e4822146c1ef6d51f4235f` |
| windows-ntpc-server | `68ec46bcd8ff3c9aef293948b47057e1d9548575cd7ddc56da0f6877b02a6575` |
| windows-ntpc-pad | `9fde9f49f1bebfb4e56cc93e4971590c1e173417aebfaab9eace08e92c62a6be` |

## 正式發布與線上更新驗收

[GitHub Release v1.0.61](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.61) 已公開，確認 latest 指向本版。以未登入的連線核對專案首頁、Release、13 個異動路徑及四個不同的附件，另從 latest 下載通用 DMG 和校驗檔。逐檔核對位元組及 SHA-256，解開公開下載的離線包，內部清單 6 項均相符。

| 正式附件 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.61-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.61/MyPad-macOS-1.0.61-universal.dmg) | 270,498,469 | `7af06f7b0cea34a5a477e07610113befc49759123b98597c825162fa62c67386` |
| [MyPad-macOS-1.0.61-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.61/MyPad-macOS-1.0.61-universal.dmg.sha256) | 99 | `4ab711b0113cf117afee0caedcb745b144227a0d7ef43ee18878bf458a9e3c93` |
| [MyPad-macOS-Offline-v1.0.61.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.61/MyPad-macOS-Offline-v1.0.61.zip) | 270,565,670 | `187d68dc36da1a0ec52fc91865475ec0273fe013ecc283c1ac96b1bad6872ff1` |
| [MyPad-macOS-Offline-v1.0.61.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.61/MyPad-macOS-Offline-v1.0.61.zip.sha256) | 98 | `7f6a647e862ea087d28b175e3105486bb28b0187196d86cb500911e5f7f88051` |

[發布後更新驗收 51947163404](https://github.com/coollinyoung/mac-mypad/actions/runs/51947163404) 的 Apple Silicon 和 Intel 均通過。v1.0.60 可偵測及下載 v1.0.61，核對 SHA-256、隔離標記及 hdiutil 映像驗證。同版不重複提示。另用 v1.0.60 正式標籤的更新模組重新下載並檢查快取重用。停板、開啟與退出順序由測試函式記錄，未覆蓋教師電腦。實機操作仍待補測。

離線操作說明另以 WebKit 和 Chrome 模擬離線使用，在 375、820 及 1440 像素寬度檢查六個導覽連結與快捷鍵說明。原 v1.0.60 下載頁及四個附件的公布校驗值均保留。

離線包保存建置時的說明、規格與測試紀錄。外部校驗檔核對 ZIP 本身，以上公開下載及更新驗收於發布後補登。
