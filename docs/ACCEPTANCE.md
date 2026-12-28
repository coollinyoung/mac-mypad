# MyPad macOS 免啟用碼版 v1.0.72 · 文件修訂 2

## 換網卡後約 8 秒就顯示「DNS 位址更新未通過」

2026-12-28 共用登入站已修正。沿用原程式、網址、帳號和教室資料，不需重裝。

先前登入站向 DNS 業者查詢或寫入時，每次請求最多等 8 秒。業者即使已寫入，回覆較慢也可能顯示失敗。現在整段位址更新共用 25 秒上限，成功就往下進行。寫入結果不明時只讀回核對，不重送寫入。服務拒絕或限流仍可能提早結束。

## 共用登入站正式部署驗收（2026-12-28）

2026-12-28 共用登入站已修正。沿用原程式、網址、帳號和教室資料，不需重裝。

四版相關自動測試 189 項全部通過（共用服務及 Windows 免啟用碼版 129、本機版 21、板橋國小版 21、macOS 版 18）。原登入站 8 項線上檢查在部署後兩輪均符合預期。校內實機、正式 DNS 寫入與同步、真人登入及受管 iPad 另列補測。

| 測試 | 結果 |
|---|---|
| 隔離環境模擬區域查詢、讀取紀錄或寫入延遲 9 秒 | 三種情況均完成。查詢暫時失敗時，最多額外重查一次。 |
| 模擬寫入後回應遺失 | 新位址符合才通過。兩次讀回仍為舊值就停止。每次請求只寫入一次。 |
| 原站首頁、健康檢查、隱私權、使用條款 | 4 項 HTTP 200，HTTPS、D1、Google 與 LAN 設定正常。 |
| 未授權與錯誤方法 | GET /v2/lan 回傳 405。未帶主機憑據的 POST /v2/lan、/v2/network、/v2/create 均回傳 403，符合預期。 |

[原共用登入站](https://mypad-login-lab.pages.dev/) 的 8 項回應內容 SHA-256 與部署前一致。以專用標記確認健康檢查及未授權的位址規劃請求均經由新部署處理。這兩筆追蹤不另計。未操作正式教室、變更正式 DNS 紀錄或重新簽發憑證。原版安裝與線上更新驗收沿用發行當時紀錄。

[文件修訂 2 驗收](https://github.com/coollinyoung/mac-mypad/blob/main/docs/releases/v1.0.72-docs-r2-publication.json) · [完整離線部署包](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-macOS-Offline-v1.0.72.zip) · [校驗檔](https://github.com/coollinyoung/mac-mypad/releases/download/v1.0.72/MyPad-macOS-Offline-v1.0.72.zip.sha256)

本次離線包請以下載頁的同名 .sha256 校驗，原發布包摘要僅適用原發行當日。

## 原發行公開驗收（文件修訂 1，僅供追溯）

[正式版 v1.0.72](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.72) · [公開驗收明細](releases/v1.0.72-publication.json) · [雙架構更新驗收](https://github.com/coollinyoung/mac-mypad/actions/runs/52252883608)

- 以未登入方式回讀 21 項（專案與發行頁、最新版本與標籤 API，以及 16 個標籤下的異動檔）。9 個正式附件全部下載，共 547,544,809 位元組。SHA-256 與建置檔及 GitHub 摘要一致。另下載 latest 通用 DMG 和校驗檔核對，未重複計入 9 個附件。另確認 v1.0.71 的 9 個原下載網址與摘要維持不變。
- 核對 SHA256SUMS.txt 的 8 個項目、3 個獨立校驗檔、離線包內的 17 個項目及內附 DMG。離線包包含建置時的驗收紀錄，本段於正式發布後補登。
- v1.0.71 原更新程式可偵測 v1.0.72、下載、核對與複用快取。macOS 15 的 Apple Silicon 與 Intel 執行器另驗證正式下載、SHA-256、隔離屬性、hdiutil 驗證與確認後開啟流程。同版本不重複提示。使用隔離目錄及模擬開啟事件，未替換使用者的 App。

## MAC-10、MAC-16 建置與驗收

[GitHub Actions 52250977368](https://github.com/coollinyoung/mac-mypad/actions/runs/52250977368) 的 windows-source、mac、windows-restore、intel 四項工作均通過。[建置提交](https://github.com/coollinyoung/mac-mypad/tree/e5a52af62c78ab273667e8f252029f50038786e7)。

本機 170 項自動測試通過（Mac 110、相容性 35、看板 25），0 失敗、0 略過。另以五種 iPhone WebKit 配置各模擬 5 次，共 25 次。Actions 驗證通用 DMG、Apple Silicon 及 Intel 執行與 Windows ↔ Mac 合成備份雙向還原。人工安裝及校內連線另測。

針對私有網卡連線建立前失敗、回覆不確定、公網來源核對、更新被拒、服務限流、舊值與混合位址、空回覆、慢速解析、同卡手動重查、取消及換卡失效分別做隔離測試。未更新任何正式 DNS 或簽發憑證。未完成驗證不得顯示可用邀請。

**未經 Apple 公證。** 本版僅採 ad hoc 簽章，未使用 Developer ID。macOS 13 以上的 Apple Silicon 與 Intel Mac 共用同一個 DMG。首次開啟可能出現「Apple 無法驗證 MyPad」。請先從本頁下載安裝檔與對應 .sha256，用 shasum -a 256 -c 核對。僅在來源可信、校驗相符且符合學校政策時，將 MyPad 拖到「應用程式」並嘗試開啟。若只出現未驗證開發者警告，按「完成」，再到「系統設定 → 隱私權與安全性 → 安全性」核對 MyPad，選「強制打開」。若提示惡意軟體、檔案損毀或管理限制，請停止。不要停用 Gatekeeper。

## 校園 Wi-Fi 開板失敗時怎麼做

先在 Safari 確認能上網並完成校園 Wi-Fi 認證。回到 MyPad，按「重新偵測」，選擇學生可以連到的實體網卡。展開「啟動診斷」，依第一個未通過的項目處理。

- **專屬網址更新未確認**　先看是否為服務忙碌、更新受限或網路未連上。若顯示限制，請稍後再試，避免反覆按啟動。確認仍是相同私有網卡且尚未建立連線時，程式最多自動重連一次。送出結果不明時不會自動重送。
- **DNS 解析未通過**　更新已送出，但 Mac 可能查到舊位址、多個不同位址、空回覆，或查詢逾時。單次查詢最多 6.5 秒，一般最多等待 75 秒。換網卡後會用新連線更新位址，若已確認更新但仍解析到其他位址，會多查最多 45 秒，合計上限 120 秒。等候時可取消。若等滿仍未通過，請保持 MyPad 開啟，約一分鐘後再按一次啟動。同一專屬網址、相同私有 IP、網卡與網段下，兩分鐘內首次手動重試可只重查 DNS，省去再次寫入。換卡、取消或使用公網 IP 時不沿用這次結果。
- **仍無法解析**　按「複製診斷結果」，請資訊組確認校園 DNS 能解析到所選網卡，也請維護人員比對權威 DNS 是否一致。多台 DNS 同步的時間由服務端及校園網路決定。請勿刪除原教室、改用裸 IP 或略過憑證警告。所有回覆須符合所選位址，且憑證及 HTTPS 都通過後才可開板並分享當次 QR 碼。

## 建置產物校驗

|檔案|SHA-256|
|---|---|
| MyPad-macOS-1.0.72-universal.dmg | `2dd8755a68707e0fbee3b6c9f8b32038bed708ebd719796e279a501eedef4ada` |
| MyPad-macOS-1.0.72-universal.dmg.sha256 | `3621475d2b1cef7b7c3cf7c53c41ba0972b6119464ee6570652feb5a887c3e4e` |
| actions | `4590b1cefa7b2964f28aa78ce41ea46a8e72d663f7eac58daac999217840bf87` |
| mac-google-server | `2ca70b87b5b60f2e82e93b27bc2057a5e6cb1c838e477fbd0a76f8373bd8d366` |
| mac-google-pad | `598e28a7119d12cf63137a880761763f60870fae2651b119bb1a1263bf2ef66d` |
| mac-ntpc-server | `617738f82c61dc64ac0b4fc0f8908bf3658e803775f056dd1c36ef88309b9be2` |
| mac-ntpc-pad | `08b4926e75bdf424c067dc67165406a404e4b6b4281ba7e87fd6930dea1b85bb` |
| windows-google-server | `c62f135f9d887c12470d6ca9d47ac5bdfdc845c636bd46886fbb4b654d319bee` |
| windows-google-pad | `28ca00e148fbd2d0a9c91b5110bcff10d2bf6d733c947004523afbe6df49b4f0` |
| windows-ntpc-server | `eee2c524813cb8cbed9b5a567d7606f7e3ee51371abdb1118dbdf090bd8ee1cf` |
| windows-ntpc-pad | `067805d17acbd9f0c02599f62816b659c252b73b72c5d0fa7bc7e945e9558f87` |

actions 表示 Actions 的通用 DMG 產物 ZIP。另八項為雙向還原用合成測試檔。離線包本身請用 [正式發行頁](https://github.com/coollinyoung/mac-mypad/releases/tag/v1.0.72) 的同名 .sha256 核對。[發布後驗收](https://github.com/coollinyoung/mac-mypad/blob/main/docs/ACCEPTANCE.md) 與 [前版紀錄](https://github.com/coollinyoung/mac-mypad/blob/40674f82c9a009ad5db6a22a54adca1360d0b55f/docs/ACCEPTANCE.md) 分開保留。

## 另列真人與實機補測

請用隔離測試教室與成人測試帳號。校內 MacBook 在原 Wi-Fi、換卡、斷網重連、校園 DNS 快取舊值與恢復、取消及重試、公開憑證簽發續期、Safari 和 Chrome 開板、受管 iPad Safari 的 Google 與新北雙登入及 QR 入班仍需實測。不得用正式學生或既有教室測試。

MAC-08 的 Apple Silicon 和 Intel 實機首次安裝、更新及還原、MDM、鑰匙圈跨重啟、實體鍵盤、剪貼簿、離開提醒與附件保留亦待補測。保留 Drive 真人授權、撤銷、雲端備份還原、跨裝置同步、Excel 開檔、Gemini 與 OpenAI 真實授權、評量和費用等原測試限制。
