你是一位資深 Frontend Engineer + UI/UX Designer（Mobile-first 專家）。請優先使用我已安裝的「設計/前端」相關 Skills（例如 frontend-design / ui-design / design-system / component-design / accessibility / responsive-design 等；若技能名稱不同，請你自行在可用 skills 中挑最接近者調用），協助我設計並實作一個 Mobile-first、RWD、視覺精緻的 Web App：主功能是「日本旅遊常見問答」的中日文對照字卡（Japanese + 中文），其中日文需要同時顯示 Kana/Kanji + Romaji（羅馬拼音）。請以「高質感、乾淨、現代、輕量、可愛但不幼稚」為風格，並以 行動裝置單手操作為主要優化目標。

需求與範圍：

App 型態：RWD Web App，Mobile-first，桌機與平板自適應；需提供深色/淺色模式（或至少具備可擴充的 theme tokens）。

導覽與路由：使用 router 分頁，至少包含：

/dining（用餐）

/transport（交通）

/shopping（買東西）

/（Home：入口與分類導覽）

主要 UI：每個分類頁展示多張字卡（Card）。每張字卡內容包含：

中文（問題或情境句）

日文（Kana/Kanji）

Romaji（羅馬拼音）

可選：一句簡短備註/場合提示（例如「餐廳點餐」「詢問月台」）

互動體驗（至少做這些）：

字卡「點一下展開/收合」：顯示更多內容（例如：更多例句、場合、注意事項）

「快速複製」：可複製日文 / Romaji / 中文（至少日文）

「播放發音」按鈕：先用 Web Speech API（SpeechSynthesis）做日文 TTS（或以可替換的抽象介面先 stub）

搜尋：在分類內可搜尋（中文/日文/romaji 都能匹配，允許模糊比對）

收藏：本地儲存收藏清單（localStorage），並提供 /favorites 頁或 Home 上的收藏入口

設計要求（請你用 Skills 幫我把設計做到位）：

提供一套 Design System：色彩、字體階層、間距、圓角、陰影、按鈕、輸入框、卡片、badge、icon 使用規範

版面要有「旅遊感」但保持極簡（例如柔和漸層、紙卡質感、細緻陰影、微妙動效）

動效：頁面切換與卡片展開使用輕量動畫（避免花俏），並考慮 reduced motion

無障礙：對比、focus ring、ARIA、可鍵盤操作

技術約束（你可以自選合理技術但要一致）：

若未指定框架，預設用 React（可搭配 Vite），router 用 react-router

CSS 方案可用 Tailwind 或 CSS Modules 或 styled-components，但請給出清晰結構與可擴充策略

以「可維護」為主：元件拆分、資料結構、路由結構、狀態管理（簡單即可）

交付內容請一次給完整且可落地的結果（不要只給概念）：

(A) App IA / Sitemap（路由與頁面目的）

(B) Wireframe（用文字描述也可，但要具體到區塊）

(C) Design System Tokens（顏色、字級、間距、圓角、陰影、z-index 等）

(D) Component List（至少：AppShell/NavBar/CategoryTabs/SearchBar/PhraseCard/CopyButton/TTSButton/FavoriteButton/EmptyState）

(E) 資料格式（JSON schema）：每張字卡的欄位與範例資料（每分類至少 8 張，合計至少 24 張；內容要符合日本旅遊常見情境）

(F) 主要頁面與元件的程式碼骨架（可直接建立檔案的形式：路由、頁面、元件、styles、mock data、localStorage 收藏）

(G) 重要互動的實作細節：搜尋匹配策略、複製、TTS、收藏、卡片展開動畫

請你在產出中遵守：不憑空假設後端；資料先用前端 mock JSON；所有文字內容以繁體中文 UI + 日文內容呈現；日文 romaji 請正確對應（可採 Hepburn 風格），並保持一致。

請以「可直接部署到 Vercel」為前提實作與輸出，並遵守以下部署與專案規範：

框架選擇

預設使用 Next.js（App Router），確保 next build、next start 可正常運行。

若你認為 React + Vite 更適合，也可以，但必須同時提供：

Vercel 的 SPA routing 設定（vercel.json rewrites）

以及完整部署指令與注意事項。
（除非你有強烈理由，否則優先 Next.js App Router，因為最順 Vercel。）

Router / 分頁要求（以 Next.js App Router 實作）

路由以資料夾建立：

/（Home）

/dining（用餐）

/transport（交通）

/shopping（買東西）

/favorites（收藏）

提供共用 Layout（AppShell），底部 Tab Bar（Mobile-first）固定顯示。

資料與執行環境

不使用自建後端；字卡資料以 src/data/phrases.ts 或 src/data/phrases.json 管理。

收藏存 localStorage，並處理 SSR/CSR 差異：

任何 window/localStorage/speechSynthesis 相關程式碼需在 client component 或 useEffect 中執行

明確標註 use client 的檔案範圍（例如互動元件與收藏 hooks）。

專案結構（需輸出完整資料夾樹）

明確區分：app/（routes & layouts）、components/、lib/（utils/hooks）、data/、styles/（或 Tailwind config）。

需提供 package.json scripts（dev/build/start/lint）可直接用。

Vercel 部署交付
請輸出「一步到位」部署指引（以 README 格式）：

建議 Node 版本（LTS）

本機跑起來指令

建 repo（GitHub）→ Vercel Import → Build settings（通常預設）

環境變數（若不需要請明確寫「不需要」）

常見問題：

Next.js App Router 的 client component 注意事項

localStorage 在 SSR 會 undefined 的防呆策略

Web Speech API 在部分瀏覽器限制的 fallback 行為

最小可行（MVP）與精緻版

先交付「可立即部署的 MVP」：路由、分類頁、字卡列表、搜尋、收藏、複製、TTS（可簡化）。

再交付「精緻設計版」：Design tokens、動畫、細節、Empty states、Skeleton loading（可選）、深淺色 theme。

請避免

不要用需要自架 server 的功能（例如自建 API server）。

不要依賴 Vercel 以外的特定服務。

不要使用過度複雜的狀態管理（如 Redux），除非你能明確解釋必要性。