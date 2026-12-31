# MyPad macOS 免啟用碼版 v1.0.76

## 課堂操作 A01–A08

[安裝檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.76/MyPad-macOS-1.0.76-universal.dmg) · [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.76/MyPad-macOS-Offline-v1.0.76.zip) · [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.76/MyPad-macOS-Offline-v1.0.76.zip.sha256)

- 白板暫停投稿時，可以複製便利貼文字或選「保留草稿並關閉」。回到同一白板核對後再儲存。AI 助教按 × 或 Esc 可繼續編輯、保留草稿或放棄內容。草稿只在同一分頁，換板、登出或重新整理前請先另存。
- 「學習評量」與 Excel 分列繳交狀態。待審核、隱藏及尚未開放等作品不會提供給模型。其他人按讚不妨礙覆核，作品或評語變更時請先複製自己的評語再重新讀取。
- 開啟即時引導後，貼文標題與內文都會檢查。修改引導模式及提醒詞後請按「儲存引導設定」。
- 課程 ZIP 清單上限為 10 MiB，附件容量限制維持不變。過大時可先複製看板，再於副本分單元整理。
- 複製整板時預設清除時間限制，也可沿用或平移日期。手動隱藏及鎖定維持不變。發出班級代碼前請先檢查學生可見內容。

通用 DMG 僅有 ad hoc 簽章，未經 Apple 公證，首次開啟可能受 Gatekeeper 或學校管理政策限制。需 macOS 13 或更新版本，請先核對來源和 SHA-256。

真人登入、真實 Google Drive 備份還原、外部 AI 服務、校內網路、實體手機與多人負載仍待補測。自動測試採合成資料。

## 自動驗收

自動測試 190 項通過，另完成 25 次 iPhone WebKit 模擬。 [GitHub Actions 通用 DMG 建置與驗證](https://github.com/coollinyoung/mac-mypad/actions/runs/52915606962) 四項工作通過。

另以合成課程確認兩種 ZIP 各一千篇中文貼文可往返，並用隔離瀏覽器測試唯讀草稿、AI 預覽、即時引導及評量設定。

---

# 前版驗收與持續適用的限制

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
