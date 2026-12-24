# MyPad macOS v1.0.49 驗收紀錄

[需求與通過條件](SDD.md) · [操作說明](../README.md) · [Actions 完整紀錄](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569) · [該次程式碼](https://github.com/coollinyoung/mac-mypad/tree/110c46b194c53ed26f7ab60bd9df7f60d356e064)

**[v1.0.49 正式發行](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49)** 採用原始通用 DMG，未經 Apple 公證，未使用 Developer ID。macOS 或校方管理政策可能阻擋安裝。依本版單次發行例外，MAC-08 仍列待驗。下列自動驗收結果適用於同一份檔案。

[原始 Actions 建置封裝](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/artifacts/17737352125)（需登入 GitHub，保留至 2027-01-07 04:38:50 UTC）。保留期過後可從 Actions 重建。每次建置請使用該次產出的校驗值。

| 核對項目 | 結果 |
|---|---|
| 檔名 | `MyPad-macOS-1.0.49-pilot-universal.dmg` |
| DMG SHA-256 | `32de6ac15865c6756b7f197f5685e7b5ba633073010a0a754f2c4ea4a53318fc` |
| Actions 外層 ZIP SHA-256 | `c2ae101c93b0c1a2552fd5f1bedd7d61f23c7950c4a3c1a3f3f5573aa93db5b2` |
| 建置主機 | macOS 15 Apple Silicon |
| 第二次驗證 | macOS 15 Intel，下載同一測試檔，先核對雜湊再掛載 |
| 簽章 | 兩端皆通過本機 ad hoc 簽章完整性檢查。未使用 Developer ID，未經 Apple 公證。 |

已將這次 Actions 檔案下載到本機，逐一核對外層 ZIP、內附校驗檔、DMG 和兩端執行紀錄。

## 公開下載驗收

2026-12-24 18:03:38（臺灣時間）以 [v1.0.49](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.49) 發布，Release ID 495923973。發布時為 Latest，非草稿、非預發行。標籤指向 [53ecdaf](https://github.com/coollinyoung/mac-mypad/tree/53ecdaf766b903ca052ea77b3f61655cb722239c)，與建置提交的差異限於文件。保留原始檔名與內容，安裝程式仍顯示 Pilot／試辦。

以下檢查均使用未登入的公開連線，於 2026-12-24 18:10:32（臺灣時間）完成。

| 項目 | 結果 |
|---|---|
| 專案首頁、固定版號發布頁與 [Latest](https://github.com/coollinyoung/mac-mypad/releases/latest) | HTTP 200，確認顯示未經 Apple 公證、Gatekeeper 及 MDM 安裝限制、兩個附件連結與 DMG 校驗值。 |
| [固定版號 DMG](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.49/MyPad-macOS-1.0.49-pilot-universal.dmg) | HTTP 200，完整讀取 270,432,078 位元組。實算 SHA-256 與本機原檔、公開校驗檔及兩種架構的建置紀錄一致。 |
| [同名校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.49/MyPad-macOS-1.0.49-pilot-universal.dmg.sha256) | HTTP 200，105 位元組。檔名與上表 DMG 一致。校驗檔本身的 SHA-256 為 `47aafa6e5d074144ac18461f62464dcb1ece1fb3da76d5f393f737fd47e1f83a`。 |
| Latest 下載連結 | 本次從 Latest 另取同名校驗檔和 DMG。分 17 段讀取完整映像，逐段比對本機原檔並依序計算全檔 SHA-256，結果與上表一致。 |

這次核對的是公開檔案。實機開啟、校內登入、公開憑證和還原仍依 MAC-08 分項驗收。

## 已完成

| SDD | 驗收內容 | 證據與範圍 |
|---|---|---|
| MAC-01 | 同一 DMG 的 `hdiutil verify`、唯讀掛載、`codesign --verify --strict --deep`、版本核對 | [Apple Silicon](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/job/159189222391) 及 [Intel](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/job/159191618878) 都驗出主程式、Electron Framework 和四個 Helper 含 arm64、x86_64 兩種架構。 |
| MAC-02、07 | 兩端從掛載的 App 啟動測試教室 | 使用隔離目錄與回送位址，驗證啟動視窗、HTTPS 回應、QR、初次教師狀態、停止後看板清單。重新建立主機控制器並解密既有設定，核對相同目錄及網址。未測整台 Mac 重新開機。 |
| MAC-03 | DNS 與憑證 | 在隔離環境模擬分配、DNS-01、簽發、續期和錯誤，使用臨時 CA 建立真實 TLS 連線，檢查換證前後指紋、拒絕錯誤 SNI、私鑰、信任鏈與 DNS。未在正式 DNS 寫入資料或向公開 CA 申請憑證。 |
| MAC-04 | 登入、角色、掃碼與跨網段 | 使用合成帳號、模擬驗證服務及 WebKit。核對指定看板、班級資格、學生與教師權限、過期邀請及分組。瀏覽器模擬不包含實體相機或受管設備的信任設定。 |
| MAC-05、06、07 | 整機與單板雙向還原 | [Windows 匯出](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/job/159188815385) → [Mac 還原及匯出](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/job/159189222391) → [Windows 還原](https://github.com/coollinyoung/mac-mypad/actions/runs/51509985569/job/159191618829)。兩種身分情境各測兩種 ZIP 與兩個方向。兩種 Mac 架構另執行封裝內備份工作執行緒，新增看板後再還原，核對看板數量及 SQLite 完整性。 |

### 測試數量與方法

- Windows 基準備份 12 項。Mac 專用 4 項、網路與備份等相容測試 35 項。上述各組沒有失敗或跳過，部分功能跨平台重複驗證。
- Mac 執行器另跑 25 次 iPhone WebKit 模擬，涵蓋 SE、13 Mini、15、15 Pro Max 及 15 橫向，各 5 項。
- 補充在 Windows 工作站以試辦組裝後的模組跑上游看板測試，共 25 項通過，包含 iPad Mini、iPad Pro 11 橫向、Google 和新北教師登入流程模擬。這組不計入 Actions。
- 雙向交換使用實際生成的 ZIP，測試身分為合成資料。[交換程式](../tools/exchange.mjs) 比對 SHA-256、SQLite 完整性、中文貼文、附件位元組、目的主機網址、授課權和舊資料保留。驗證損毀、取消、格式混用、身分不符時不覆寫。兩端不交換登入狀態或金鑰。
- 新北情境用相同的合成新北識別碼在不同教室認領。Google 整機情境用相同合成主機識別碼。另測相同信箱、不同主機識別碼會被拒絕整機還原，單一看板仍可匯入為副本。測試未提供將既有 Windows 主機身分搬到 Mac 的機制。
- 沒有帶入桌面 Google Drive OAuth 設定，雲端硬碟測試使用模擬服務。試辦教材移轉採本機 ZIP。

### 兩端比對一致的合成測試檔 SHA-256

每次測試重新建立教室，以下只適用於這次執行。

| 來源 → 目的 | 教師識別 | 類型 | SHA-256 |
|---|---|---|---|
| Windows → Mac | 新北 | Server | `b09b55f4760e29fb6a74979facf87c723b51e82fa2a0d41030c353d35d8c1ffc` |
| Windows → Mac | 新北 | Pad | `53d206a12005d043829168152c7c9e37fe2dd5ec69afc00d0929b867f5072043` |
| Windows → Mac | Google | Server | `9a36838a5ca0e48c2a5422d901b6a0b8bf0dfd3ffb88bfff019fb77cf9772ca2` |
| Windows → Mac | Google | Pad | `d6edc6e25db09fec2b1c2ff6d615f8e4dd308c03daf2c165d61ba54cdbd7eac6` |
| Mac → Windows | 新北 | Server | `5cf40af1eff6f8a309bef17195a1b55df5ee9d40160a34fea23fb8991f4d7503` |
| Mac → Windows | 新北 | Pad | `9e14147d8cc3150c3a0d730200c7407a93f6d700d3e841be3be7e78574d149a7` |
| Mac → Windows | Google | Server | `4efc5c867c31d508e8cb74aa82b664a70ba81bf8c070f541e478afcad2edbafb` |
| Mac → Windows | Google | Pad | `9a68c972422c36351131bd6456d1c51d4d9a5a3b614c7857b5b3ffd13e78c066` |

## MAC-08 校內待驗

以下都必須使用隔離教室、無學生資料的測試教材、獲准的測試網路與成人測試帳號。不得上傳 QR、登入連結、憑證私鑰、Token、帳號或教室檔案。

- [ ] 在乾淨的 Apple Silicon 和 Intel Mac 上，分別確認下載、安裝、啟動及學校管理政策。若系統阻擋，記錄提示後停止，不停用保護。
- [ ] 測試實體 Wi-Fi、有線網卡、網路切換及防火牆。退出程式、重新啟動電腦，使用同一 Mac 帳戶檢查 Keychain 解密、原網址、教室與教材。
- [ ] 教師同意訂戶協議及 DNS 公開範圍後，使用全新的試辦子網域驗證公開簽發和續期。核對 DNS、主機及憑證，不接管既有 Windows 名稱。
- [ ] 受管 iPad 以 Safari 在校內同網段及可達的跨網段掃碼。由兩個獨立測試教室分別核對成人 Google、新北教師登入、看板標題及附件。遇憑證警告或白畫面即停止。
- [ ] 在教室兩端用圖形介面實際做整機還原、單板匯入，核對目的端連線與先前教室副本。Google 換機驗證整機拒絕與單板成功兩條路徑。
- [ ] 另行完成 Developer ID 簽章、Apple 公證及下載後首次啟動驗證。本次發行例外未完成這些項目。
