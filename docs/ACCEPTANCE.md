# MyPad macOS 免啟用碼版 v1.0.59

**未經 Apple 公證。** MyPad v1.0.59 只有 ad hoc 簽章，未使用 Developer ID。第一次打開時，macOS 門禁（Gatekeeper）可能提示「Apple 無法驗證 MyPad」。請先核對來源與檔案，再決定是否開啟。

**遇到下列情況請停止。** 來源不明、校驗失敗、系統指出檔案已損壞、已偵測到惡意軟體或會損害電腦時，請勿強制打開。學校管理的 Mac 須先取得授權。若 MDM 或校方政策阻擋，請洽資訊人員。

## v1.0.59 正式建置驗收

[GitHub Actions 51795363196](https://github.com/coollinyoung/mac-mypad/actions/runs/51795363196) 四項工作均通過。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/d84074268405c9afa9cf2fc08b3645b626d45ee7)。Windows 固定參考測試 12 項、Mac 測試 49 項（含 MAC-13 五項及 MAC-14 四項）、相容性測試 35 項、iPhone WebKit 模擬 25 次。

- Apple Silicon 與 Intel 掛載同一份通用映像，核對主程式與框架架構、ad hoc 簽章結構、啟動、重啟、ZIP 還原、說明、Info.plist 回傳協定及主類別。兩端均回報 `driveAvailable: true` 和 `driveReturn: true`。預設瀏覽器、Safari 與 Chrome 的本機測試頁均收到請求。
- MAC-14 在主程式模擬兩次相同的取消通知，確認只處理第一次。隔離測試涵蓋 WebKit 按鈕、啟動器、教師身分、錯誤路徑、逾時、取消、重送與登出。四種匿名授權請求均到達 Google 登入頁，未使用真人帳號。建置驗證當時的前版 v1.0.58 更新。正式版公開下載及線上更新結果另載於[專案驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md)。
- 待補測項目包括 Safari 真人授權和雲端備份還原。請由成人教師保留 Safari 安全警告設定，確認 Google 同意後能回到 MyPad，沒有出現 HTTP 警告，且面板顯示正確帳號。另測取消與撤銷、校方政策、Keychain 跨重啟、乾淨 Mac 首次安裝、原機更新、換網卡、公開憑證簽發及續期、成人教師雙登入和受管 iPad。只用隔離測試資料。

### 建置產物校驗

| 檔名 | 位元組 | SHA-256 |
|---|---:|---|
| MyPad-macOS-1.0.59-universal.dmg | 270,485,494 | `b515c5e93aeb747d6fe2faae357918dedaadcba20547a3668eb6b6ae4abde7b5` |
| MyPad-macOS-1.0.59-universal.dmg.sha256 | 99 | `d502543ec0b4013d8b10dc7f2efedce549bc22cc1631bfa743b66949677478f2` |
| [建置用 Actions ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51795363196/artifacts/17852257462) | 270,485,941 | `3b6a05b8574696703c2b9f9ef16aa6ab3fad80b9a8ab996cc655d2b078aa3eb0` |

### Windows 與 Mac 雙向備份還原

在隔離環境以合成教師匯出及還原，兩端 8 份 ZIP 的 SHA-256 逐項相符。Server 表示整機，Pad 表示單一看板。

| 來源、身分、類型 | SHA-256 |
|---|---|
| mac · google · Pad | `fe696eb3c4848e2b457345de789df5fec4eae74722726ed47e7002123d890ac6` |
| mac · google · Server | `5d4ca0684eec79e682226b68468b16f565accf7aac69806baee3ce53499ceeec` |
| mac · ntpc · Pad | `236a22ec19cb630abad9ab0cb2bebeb932c742c790335c3b3c4d1641e120d0ba` |
| mac · ntpc · Server | `0808f48d9bb00efd908c0e2c890f2ae2a0aa313865595ab3885032a13fb2d169` |
| windows · google · Pad | `c91134ce2ddfc7568427f8cc4fd644bad815a346254a682fdf62621dfabd997f` |
| windows · google · Server | `6907f8400a475886b5d9a5d00700340f2dc92cc448397b95ad572d7c59ecf5bc` |
| windows · ntpc · Pad | `084af66cda299826917e744d31e0f9620e40bb4206afb561ae30154afbb735a7` |
| windows · ntpc · Server | `77a687a77ae3290ac7c737ca22fe40062fc76a9c079ce834602abe76e6ddbb08` |

[上版 v1.0.58 完整驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/931f05e442de070cdd63fd587e9e9ec82f1028d9/docs/ACCEPTANCE.md)

MyPad-macOS-Offline-v1.0.59.zip　270,512,793 位元組，SHA-256 為 `20b23c85b9368ef45feaa0fe8b0e43f05222ab24aae2d87794ae9327d7899c6f`。

[正式發布頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.59) · [通用 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-1.0.59-universal.dmg) · [DMG 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-1.0.59-universal.dmg.sha256)

[完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-Offline-v1.0.59.zip) · [ZIP 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-Offline-v1.0.59.zip.sha256)

## 發布後公開驗收 · 2026-12-25

[GitHub Release v1.0.59](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.59) 已設為 Latest。正式標籤對應 [發布提交](https://github.com/coollinyoung/mac-mypad/tree/75d25b87a0421bf2976ee6de20e96818aa2619ea)，與建置提交的差異只有 README 和驗收紀錄。安裝程式及舊版本附件未被替換。

| 公開下載 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.59-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-1.0.59-universal.dmg) | 270,485,494 | `b515c5e93aeb747d6fe2faae357918dedaadcba20547a3668eb6b6ae4abde7b5` |
| [MyPad-macOS-1.0.59-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-1.0.59-universal.dmg.sha256) | 99 | `d502543ec0b4013d8b10dc7f2efedce549bc22cc1631bfa743b66949677478f2` |
| [MyPad-macOS-Offline-v1.0.59.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-Offline-v1.0.59.zip) | 270,512,793 | `20b23c85b9368ef45feaa0fe8b0e43f05222ab24aae2d87794ae9327d7899c6f` |
| [MyPad-macOS-Offline-v1.0.59.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.59/MyPad-macOS-Offline-v1.0.59.zip.sha256) | 98 | `32da666e0fefddb4666fbdb07dac7b0750b900afc634a3ae7a256dc9ae8fc728` |

四個公開附件均以未登入方式重新下載，逐位元組比對正式檔。大小及 SHA-256 與 GitHub 摘要一致。兩份校驗檔、ZIP 內六項清單及內附 DMG 均核對相符。離線包中的驗收紀錄截至封裝時，發布後結果請以本頁為準。WebKit 和 Chrome 在 320、768、1280 像素寬度檢查離線操作說明，導覽和版面皆通過。

### MAC-09 線上更新

[發布後更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/51796913939) 的 Apple Silicon 與 Intel 兩項工作都通過。兩端從公開 Latest 檢查 v1.0.58 可升級至 v1.0.59，下載後核對 SHA-256、macOS 下載隔離標記與 hdiutil 映像完整性。同版不重複提示。另於 Windows 隔離目錄使用 v1.0.58 的原始更新模組，實測下載、快取及再次比對，8 項更新測試通過。

停板、開啟安裝程式及退出採用測試替身。未替換教師電腦上的 App，未操作正式教室或讀取使用者的 Google Drive。MAC-14 及 MAC-08 的 Safari 真人授權、雲端備份還原與校內實機項目仍待補測。本版沒有 Developer ID 或 Apple 公證。
