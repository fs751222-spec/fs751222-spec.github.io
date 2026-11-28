# SemiCoach｜半導體外商英文隨身訓練系統 (PWA + Gemini API)

專為預計轉職半導體廠或外商設備商（ASML、Applied Materials、Lam Research、KLA、TEL 等）**FSE / CSE / PE / AE** 工程師設計的手機零碎時間英文訓練 Web App。

## 核心特色
- **本機安全儲存 Gemini API Key**：在網頁右上角「設定 API Key」輸入你自己的免費 Google AI Studio 金鑰，只保存在手機本機瀏覽器（`localStorage`），絕不上傳至第三方伺服器。
- **AI 外商主管語音對練室**：支援直接按「🎙️ 錄音直傳 Gemini」或語音轉字開口回答，由 Gemini 扮演荷蘭／美商主管即時追問並用語音朗讀（內建「純聽力盲測模式」與多國口音切換）。
- **一鍵自動整理 3 重點存入字卡庫**：12 分鐘對練結束按一下按鈕，自動挑出 3 句外商升級講法與 3 張半導體術語卡存入本機，免手抄筆記。
- **白天 8 分鐘 AI 半導體精讀**：隨時生成 180 字外商技術短文，同步補齊微影、蝕刻、薄膜、高真空等非本科製程常識。
- **原生級 PWA 支援**：部署上 GitHub Pages 後，可直接在 iPhone Safari / Android Chrome「加入主畫面」全螢幕開啟。

## 部署至免費 GitHub Pages 步驟
1. 將本資料夾推送至你的 GitHub 公開 Repository（例如 `semi-english-coach`）。
2. 進入 GitHub Repo 的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 選擇 **Deploy from a branch**，Branch 選 `main` 與 `/ (root)`，按下 **Save**。
4. 等待約 1 分鐘，打開 `https://<你的帳號>.github.io/semi-english-coach/`：
   - **iPhone (Safari)**：點選下方「分享 ⬆️」→ **加入主畫面**。
   - **Android (Chrome)**：點選右上角「⋮」→ **安裝應用程式 / 加到主畫面**。
5. 點開桌面上的 **SemiCoach** 圖示，點擊右上角「設定 API Key」貼上免費金鑰即可開練！
