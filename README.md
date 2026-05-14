# 有問必答 (Academic Atelier) - 學術藝術工作室 🎓

這是一款專為學術交流與專業知識共享設計的高端問答平台。結合了 **AI 預分析技術**、**專家認證機制**與**精緻的視覺設計 (Glassmorphism)**，為學習者提供一個權威且美觀的知識沙龍。

## 🌟 核心亮點

- **💎 極致視覺體驗**：採用流體動態漸層 (Mesh Gradient) 與 磨砂玻璃 (Glassmorphism) 設計。
- **🤖 AI 學術導師**：整合 Google Gemini API，發帖即享 AI 自動生成的深度學術分析。
- **✔️ 專家認證機制**：透過權威標章 (Expert Badge) 與藍色勾勾，確保回答的品質與可信度。
- **🏆 榮譽殿堂**：3D 頒獎台設計的排行榜，激勵社群知識共享與互動。
- **📱 全響應式設計**：完美適配各種行動裝置，隨時隨地進行學術討論。

## 🛠 技術架構

- **前端**: React 18, Tailwind CSS, Framer Motion, Lucide Icons
- **後端**: Supabase (PostgreSQL, Auth, Realtime)
- **AI 引擎**: Google Gemini 1.5 Pro
- **部署**: Vite

## 🚀 快速開始

1. **安裝依賴**:
   ```bash
   npm install
   ```

2. **環境變數設定**:
   建立 `.env.local` 並加入您的 Supabase 與 Gemini API Key：
   ```env
   VITE_SUPABASE_URL=your_url
   VITE_SUPABASE_ANON_KEY=your_key
   VITE_GEMINI_API_KEY=your_gemini_key
   ```

3. **啟動開發伺服器**:
   ```bash
   npm run dev
   ```

## 📊 資料庫設定
請參考專案根目錄下的 `init.sql` 與 `seed.sql` 進行 Supabase Table 的初始化與測試資料寫入。

---
*本專案由 許有誠 開發，作為學術研究與前端開發實踐之期末個人報告作品。*
