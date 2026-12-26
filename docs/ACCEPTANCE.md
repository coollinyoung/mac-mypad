# MyPad macOS 免啟用碼版 v1.0.60

**修正斷線停板後仍顯示綠燈和上次等待秒數的問題。** 適用 Apple Silicon 與 Intel，最低系統設定為 macOS 13。

啟動中顯示藍燈，等待 DNS 更新時顯示橘燈，取消等待後回到灰燈。若網卡或憑證異常導致停板，畫面會改為紅燈，清除舊秒數、班級代碼及 QR 碼。較晚抵達的啟動回覆不會把狀態改回綠燈。

1. 看到「已停止，請重新偵測網路」時，先恢復網路，再按「重新偵測」。若沒有可用網卡，請先檢查 Wi-Fi 或網路線。
2. 確認選到學生能連上的網卡，再手動啟動。等待秒數從 0 開始。真實 IP 和虛擬 IP 都沿用原專屬網址與 Let’s Encrypt 公開憑證。
3. 待專屬網址通過驗證後，教師以原帳號開啟看板，學生重掃新邀請。遇到憑證警告時請停止登入。

**未經 Apple 公證。** MyPad v1.0.60 只有 ad hoc 簽章，未使用 Developer ID。第一次打開時，macOS 門禁（Gatekeeper）可能提示「Apple 無法驗證 MyPad」。請先核對來源與檔案，再決定是否開啟。

**遇到下列情況請停止。** 來源不明、校驗失敗、系統指出檔案已損壞、已偵測到惡意軟體或會損害電腦時，請勿強制打開。學校管理的 Mac 須先取得授權。若 MDM 或校方政策阻擋，請洽資訊人員。

## v1.0.60 正式建置驗收

[GitHub Actions 51923820403](https://github.com/coollinyoung/mac-mypad/actions/runs/51923820403) 四項工作均通過。[建置原始碼](https://github.com/coollinyoung/mac-mypad/tree/3349fbd132426867e5dbce1ddc35f59c88c7fb93)。固定 Windows 來源測試 12 項、Mac 測試 51 項、相容性測試 35 項全數通過。另完成五種 iPhone WebKit 設定共 25 次模擬。

- MAC-12 在隔離環境模擬網路中斷通知，確認紅燈、舊秒數及邀請清除、延遲回覆不覆寫停板、重新偵測及再次啟動從 0 秒計時。保留原網址、授權及資料。
- Apple Silicon 與 Intel 驗證同一份通用映像，涵蓋掛載、架構、ad hoc 簽章結構、啟動、重啟、還原、說明與瀏覽器開啟。MAC-14 保留 Google Drive 的 macOS 授權回傳，無須關閉 Safari 安全警告。建置時兩端的公開更新測試指向當時的 v1.0.59。
- Windows 與 Mac 分別產生 Google 及新北測試資料的整機和單板備份，由另一平台還原，核對 8 份 ZIP。建置產物已對照 Actions 的 SHA-256 及 DMG 校驗檔。
- 正式下載、離線包與新版線上更新的結果另載於[公開驗收紀錄](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md)。

## 另列真人與實機補測

MAC-08、受管 iPad Safari 成人教師雙登入、校內實際斷網及換卡、實際簽發續期和 DNS、乾淨 Mac 首次安裝及原機升級、MDM、Keychain 跨重啟、Safari 真人 Drive 授權及撤銷、雲端備份上傳與下載還原仍待驗證。只用隔離測試教室，遇到安全警告請停止。未用正式教室或學生帳號驗收。

### 建置產物校驗

| 檔案或測試來源 | SHA-256 |
|---|---|
| MyPad-macOS-1.0.60-universal.dmg | `46f5dbc3dd1e47520806d4977575e6e67443179d3471780d2a4e265fb2b0027e` |
| MyPad-macOS-1.0.60-universal.dmg.sha256 | `10af7335131d803f1f3bf3a327595fab3f49f8f44ff704d63ddc7d588eca4775` |
| Actions 通用映像 ZIP | `5cd257f91a8750d3d0fcec677cc348fa6a0370a181426d5c9ce4619c113f776f` |
| mac-google-server | `5745311d967cc3aa9a3d19a5036d7c4c0afef47c2e1187d8258d4d328104a358` |
| mac-google-pad | `be6bf91384d230367d4df7a24c2d1c01216d67ee77cae39dcf9b3c25133cac6f` |
| mac-ntpc-server | `4f13bd75d0d7c686daf0a9eccf765bb5f40064f6604a941a7787bef9570106d5` |
| mac-ntpc-pad | `700440547bca9818d5850ac0b8a3eec1c6ce5ea0697606f67b0c22552bc5c37f` |
| windows-google-server | `ab878915629cd5530c6643d29851786e29340ca843308579c1612b1424232724` |
| windows-google-pad | `24e3e4cbde69b58cec7add661b9426d8ed5f2b58acebb54e944f9e5e9dee094e` |
| windows-ntpc-server | `ef107c1aa29c1ce0246879ff472aeea9ab2a85ed3315d9adf5b49bd3c9f02bba` |
| windows-ntpc-pad | `5eeabb5f0ea5fb009f7c96d938519d8e1b8362892d152eda337702b542b5764b` |

## 正式發布與線上更新驗收

[GitHub Release v1.0.60](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.60) 已公開。確認 latest 指向本版，專案首頁與下載頁均標示未經 Apple 公證。9 項主線文件與程式公開回讀相符。完整下載 4 個不同的正式附件，並從 latest 另行下載 DMG 和校驗檔。每次都比對位元組及 SHA-256。離線 ZIP 內 6 項檔案逐一通過校驗，含同一份通用 DMG。

| 正式附件 | 位元組 | SHA-256 |
|---|---:|---|
| [MyPad-macOS-1.0.60-universal.dmg](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.60/MyPad-macOS-1.0.60-universal.dmg) | 270,497,697 | `46f5dbc3dd1e47520806d4977575e6e67443179d3471780d2a4e265fb2b0027e` |
| [MyPad-macOS-1.0.60-universal.dmg.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.60/MyPad-macOS-1.0.60-universal.dmg.sha256) | 99 | `10af7335131d803f1f3bf3a327595fab3f49f8f44ff704d63ddc7d588eca4775` |
| [MyPad-macOS-Offline-v1.0.60.zip](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.60/MyPad-macOS-Offline-v1.0.60.zip) | 270,562,125 | `a2a1af6b5ff114892c0eb6b30e46cac9c0b9fdfa0bd5ec24fbbc0623f4365c20` |
| [MyPad-macOS-Offline-v1.0.60.zip.sha256](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.60/MyPad-macOS-Offline-v1.0.60.zip.sha256) | 98 | `ee512d8cb0c181855339031619f8ff22e255690d20e375f078a0251e4ec88c3e` |

[發布後 GitHub Actions 51925154192](https://github.com/coollinyoung/mac-mypad/actions/runs/51925154192) 的 Apple Silicon 與 Intel 工作均通過。v1.0.59 可取得 v1.0.60，下載後通過 SHA-256、隔離標記及 hdiutil 驗證，同版不重複提示。停板、開啟與退出順序以測試函式記錄。另用前版更新模組獨立下載，重啟更新模組後可沿用快取。未覆蓋教師主機，真人與實機項目仍待補測。
