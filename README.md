# 日本旅遊字卡 (JP Travel Flashcard)

日本旅遊常見問答的中日文對照字卡 Web App，Mobile-first、RWD，支援深色/淺色模式。

## 技術棧

- **框架**: Next.js 14 (App Router)
- **樣式**: Tailwind CSS + CSS 變數 (Design tokens)
- **資料**: 前端 mock (`data/phrases.ts`)，無後端
- **收藏**: localStorage
- **TTS**: Web Speech API (client-only)

## 環境需求

- **Node**: 建議 LTS（如 20.x）
- **環境變數**: 不需要

## 本機執行

```bash
# 安裝依賴
npm install

# 開發
npm run dev
```

開發伺服器預設為 [http://localhost:3000](http://localhost:3000)。

```bash
# 建置
npm run build

# 正式環境預覽
npm run start
```

```bash
# Lint
npm run lint
```

## 專案結構

```
JP_app/
  app/                 # Next.js App Router
    layout.tsx
    page.tsx           # Home
    dining/
    transport/
    shopping/
    favorites/
  components/          # UI 元件
  data/                # 字卡資料 (phrases.ts)
  lib/
    hooks/             # useFavorites
    utils/             # search
  tailwind.config.ts
  next.config.js
```

## Vercel 部署

1. 將專案推送到 GitHub。
2. 在 [Vercel](https://vercel.com) 選擇 **Import Project**，選取該 repo。
3. **Build settings** 使用預設即可：
   - Framework: Next.js
   - Build Command: `next build`（預設）
   - Output Directory: `.next`（預設）
4. 部署後即可取得 URL。

**環境變數**: 不需要設定。

## 常見問題

### Next.js App Router 的 client component

- 使用 `window`、`localStorage`、`speechSynthesis` 的邏輯請放在 `"use client"` 元件或 `useEffect` 內。
- 互動元件（TabBar、PhraseCard、SearchBar、ThemeToggle、CopyButton、TTSButton、FavoriteButton）皆為 client component。

### localStorage 在 SSR 會 undefined

- 收藏狀態僅在 client 讀寫；SSR 不存取 localStorage。
- `useFavorites` 在 hydration 後才從 localStorage 讀取，避免 hydration mismatch。
- 初次 render 收藏按鈕為「未收藏」，hydration 後再更新為正確狀態。

### Web Speech API 限制

- 僅在 client 偵測與使用；不支援時 TTS 按鈕不顯示。
- 部分瀏覽器或環境可能不支援日文 TTS 或需使用者互動後才能播放。

### 深色模式

- 主題儲存於 localStorage (`jp-flashcard-theme`)。
- 首次造訪依 `prefers-color-scheme` 決定；可於 header 切換深色/淺色。

## License

Private.
