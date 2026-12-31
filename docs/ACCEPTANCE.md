# MyPad macOS 免啟用碼版 v1.0.77

## 課堂操作 B01–B06

[安裝檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.77/MyPad-macOS-1.0.77-universal.dmg) · [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.77/MyPad-macOS-Offline-v1.0.77.zip) · [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.77/MyPad-macOS-Offline-v1.0.77.zip.sha256)

- 備課時開啟「齒輪 → 看板工具 → 上課前檢查」。用另一台裝置掃碼進入教室，再發給全班。複製診斷結果時會移除識別資訊。
- 匯入備份前核對看板、貼文、留言和附件。單板匯入會新增副本，教師完整課程 ZIP 不含 AI 評量紀錄。整機還原會取代目前資料，確認前請先另存備份。
- 協同教師可各自復原筆畫。若斷線，請保留原分頁，重連後等筆畫儲存完成再離開。
- 在「AI 共用金鑰」選擇模型，按「測試 API 連線」。確認後才會傳送不含學生資料的短文，服務商可能計費。全班評量前請核對預估請求次數。
- 在「看板工具」選擇基礎、教學或進階模式，以星號收藏，再拖曳或按上下移動排序。偏好依教師和看板分開保存。

通用 DMG 僅有 ad hoc 簽章，未經 Apple 公證，首次開啟可能受 Gatekeeper 或學校管理政策限制。需 macOS 13 或更新版本，請先核對來源和 SHA-256。

真人登入、真實 Google Drive 備份還原、外部 AI 服務、校內網路、實體手機與多人負載仍待補測。自動測試採合成資料。

## 自動驗收

自動測試 195 項通過，另完成 25 次 iPhone WebKit 模擬。 [GitHub Actions 通用 DMG 建置與驗證](https://github.com/coollinyoung/mac-mypad/actions/runs/52930055325) 四項工作通過。

以合成資料在 Chromium 與行動版 WebKit 確認課前檢查、工具收藏與看板切換、AI 測試取消及確認、共同畫記與重連後不重複寫入。未確認的筆畫只暫存在原分頁。

---

# 前版驗收與持續適用的限制

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
