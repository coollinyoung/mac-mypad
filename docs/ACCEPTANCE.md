# MyPad macOS 免啟用碼版 v1.0.58

**未經 Apple 公證。** MyPad v1.0.58 只有 ad hoc 簽章，未使用 Developer ID。第一次打開時，macOS 門禁（Gatekeeper）可能提示「Apple 無法驗證 MyPad」。請先核對來源與檔案，再決定是否開啟。

**遇到下列情況請停止。** 來源不明、校驗失敗、系統指出檔案已損壞、已偵測到惡意軟體或會損害電腦時，請勿強制打開。學校管理的 Mac 須先取得授權。若 MDM 或校方政策阻擋，請洽資訊人員。

## v1.0.58 正式建置驗收

[GitHub Actions 51788596189](https://github.com/coollinyoung/mac-mypad/actions/runs/51788596189) 四項工作均通過。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/c1e6a71469a8aa484a857969911c1ed0ab82668b)。Windows 參考測試 12 項、Mac 測試 45 項（含 MAC-13 五項）、相容性測試 35 項、iPhone WebKit 模擬 25 次。本次建置重新封裝正式說明，程式版本維持 v1.0.58。

- Apple Silicon 與 Intel 掛載同一映像，驗證雙架構、ad hoc 簽章結構、程式版本、說明、啟動、重啟和 ZIP 還原。兩端均回報 `driveAvailable: true`。預設瀏覽器、Safari 和 Chrome 的本機測試頁皆收到請求。
- 授權驗收使用隔離教室和模擬 Google 回呼，涵蓋 WebKit 按鈕、啟動程式、教師權限、拒絕授權、狀態錯誤、網路失敗、重新啟動及本機 ZIP。建置階段驗證當時最新的 v1.0.57 更新。發布後的公開回讀和線上更新結果另載於[專案驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md)。
- 尚待成人教師實機驗證 Google 同意與撤銷、學校帳號政策、Keychain 跨重啟及實際雲端備份、下載和隔離還原。乾淨 Mac 首次安裝、原機覆蓋更新、實地換網、公開憑證簽發與續期、校內成人教師雙登入和受管 iPad 仍待補測。請勿使用正式學生或教室資料進行測試。

### 建置產物校驗

| 檔名 | 位元組 | SHA-256 |
|---|---:|---|
| MyPad-macOS-1.0.58-universal.dmg | 270,413,283 | `b661b291a477fbb177c5f6ba72248c0e057a46fc4aaffff254dd3627e7505deb` |
| MyPad-macOS-1.0.58-universal.dmg.sha256 | 99 | `80a885b816b574c65d1d851335e1a4bba1d581d91ffa9cc2b974c8c7d433185d` |
| [建置用 Actions ZIP](https://github.com/coollinyoung/mac-mypad/actions/runs/51788596189/artifacts/17848919210) | 270,413,730 | `f011aaf7cb434bb84729474315a54ceabadcbbc2702babe23673feb86624b591` |

### Windows 與 Mac 雙向備份還原

在隔離環境以合成教師匯出及還原，兩端 8 份 ZIP 的 SHA-256 逐項相符。Server 表示整機，Pad 表示單一看板。

| 來源、身分、類型 | SHA-256 |
|---|---|
| mac · google · Pad | `4b0652fd765be8c371adc2df10ab163830987525bf8c8715eef0de4425b82e94` |
| mac · google · Server | `b9c7534196b7fa0a1b304561794a852da0cd8ea575f2353e3975417d1a14e3ba` |
| mac · ntpc · Pad | `e4aa97065d2481588639db1c3ad3982d83df6901926852dd5268832e147d4be9` |
| mac · ntpc · Server | `906a28a94467126a8654c113cd20138b9242a37564d9a046a2fdf12812787156` |
| windows · google · Pad | `62a40d3edeb622b846bff75a1a4ed466c12fcb01a11ab3441e454c251532df20` |
| windows · google · Server | `76ea3c1b3d6db59c8833746aace6b0a6d2e19a4f5efbeef042b6cf4660433334` |
| windows · ntpc · Pad | `83a616c90be96f6aa3e8831ab327c6b58accbe833eb7de099d200aef44956a88` |
| windows · ntpc · Server | `f81185c8d9eceb4cb3a295b446bd33848adf3bf4f3dc7a01b1f5fdae2fa00d05` |

MyPad-macOS-Offline-v1.0.58.zip　270,439,088 位元組，SHA-256 為 `248f91abda0ae6d3446ff3796fef926b0d1a1dca9795d5e52883e4c4020bf674`。

[正式發布頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.58) · [完整離線包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-Offline-v1.0.58.zip) · [ZIP 校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-Offline-v1.0.58.zip.sha256)

[上版 v1.0.57 文件修訂 2 驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/8f1eb08f241d79963f389e729a6d62540b0f21d1/docs/ACCEPTANCE.md)

## 發布後公開驗收 · 2026-12-25

[GitHub Release v1.0.58](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.58) 已列為 Latest。匿名存取確認 Latest 導向本版、正式頁顯示安裝限制及兩份下載校驗值。既有 v1.0.57 六個附件均保留原值。

| 公開下載項目 | 位元組 | 匿名下載後的 SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.58-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-1.0.58-universal.dmg) | 270,413,283 | `b661b291a477fbb177c5f6ba72248c0e057a46fc4aaffff254dd3627e7505deb` |
| [MyPad-macOS-1.0.58-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-1.0.58-universal.dmg.sha256) | 99 | `80a885b816b574c65d1d851335e1a4bba1d581d91ffa9cc2b974c8c7d433185d` |
| [MyPad-macOS-Offline-v1.0.58.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-Offline-v1.0.58.zip) | 270,439,088 | `248f91abda0ae6d3446ff3796fef926b0d1a1dca9795d5e52883e4c4020bf674` |
| [MyPad-macOS-Offline-v1.0.58.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.58/MyPad-macOS-Offline-v1.0.58.zip.sha256) | 98 | `b8a401d79ccd93ad63414b8f1c2a6e9416357cdc904397f24b1c65e0f912aa6e` |

4 項匿名實際下載的大小、SHA-256 與 GitHub 摘要和交付原檔相符。ZIP 內 SHA256SUMS.txt 所列 6 項均通過，解壓的 DMG 與獨立下載的 DMG 逐位元組一致。操作說明通過 WebKit 與 Chrome 離線導覽、320、768 及 1280 像素寬度檢查。離線包所附紀錄截至封裝時，發布後證據以本節為準。

### MAC-09 線上更新

[發布後更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/51789965501) 的 Apple Silicon 與 Intel 作業都通過。兩端使用與 v1.0.57 相同的更新模組讀取公開 Latest，從 v1.0.57 偵測並下載 v1.0.58，驗證 SHA-256、macOS 下載隔離標記及 hdiutil 映像完整性。v1.0.58 不重複提示。另於 Windows 隔離目錄載入 v1.0.57 原模組，核對正式下載和快取中的完整檔案，8 項更新測試通過。

停板、開啟安裝檔及退出程式以測試替身驗證，未操作真實教室或替換使用者 App。已裝同版試裝檔者請手動更新。真人 Google 授權、Drive 上下載和備份還原、原機 Finder 覆蓋安裝與前述 MAC-08 項目仍待補測。

## MAC-14　Safari 授權返回修正的本機驗證（未發布）

此節記錄 v1.0.58 發布後的開發工作，不變更上述正式版檔案與校驗值。舊版的 Google Drive 授權會返回本機 HTTP 服務，與 Safari 的警告相符。照片無法確認最終轉址。修正後由 macOS 交回 MyPad，不再為 Drive 建立 HTTP 監聽。

- 在 Windows 隔離目錄重新組裝 Mac 程式，Mac 專案測試 49/49、參考回歸測試 35/35、五種 iPhone 尺寸 WebKit 模擬 25/25。涵蓋主程式接收事件、網頁及啟動器、重送、取消、錯誤路徑、逾時、重啟和登出。WebKit 與 Chrome 離線操作說明在 320、768、1280 像素寬通過。
- 使用原 DMG 的 Info.plist 與新版封裝設定，在 Windows 以 electron-builder 模擬寫入協定。核對主類別及註冊名稱。Google 官方授權端點對連接、換帳號、選教材和選備份四種匿名請求均回覆 302 至 Google 登入，未登入或取得權杖。
- 仍需通用 DMG 雙架構掛載檢查。在安裝的 Mac 開啟 Safari 的 HTTP 警告，從兩個入口以成人教師帳號操作，確認 Google 同意後只需選擇打開 MyPad，回原面板即顯示正確帳號。再驗證拒絕、取消後重試、選檔、Keychain、雲端上下載與備份還原。遇到不安全連線或程式名稱不符即停止。
