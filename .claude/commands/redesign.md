# /redesign — 極簡黑白設計系統套用指令

將指定頁面或元件重構為「極簡黑白（Minimalist Monochrome）」設計風格。
適用於 JXWEB 專案（Next.js 15 App Router + TailwindCSS v4）。

---

## 使用方式

```
/redesign <目標描述>
```

範例：
- `/redesign 首頁` — 重新設計 src/app/(frontend)/page.tsx
- `/redesign Header 元件` — 重構 src/components/layout/Header.tsx
- `/redesign 部落格列表頁` — 重構 src/app/(frontend)/blog/page.tsx

---

## 設計系統規範（執行前必讀）

### 色彩（絕對黑白）

| 用途 | 值 |
|---|---|
| 背景 | `#FFFFFF` |
| 主文字 | `#000000` |
| 次要文字 | `#525252` |
| 淡底色 | `#F5F5F5` |
| 邊框（主） | `#000000` |
| 邊框（淡） | `#E5E5E5` |
| 反色背景 | `#000000`（白字） |

**禁止使用任何藍色、漸層、彩色 accent。黑色本身就是 accent。**

---

### 字型

套用前先確認 `src/app/layout.tsx` 已載入以下 Google Fonts：

```tsx
import { Playfair_Display, Source_Serif_4, JetBrains_Mono, Noto_Sans_TC } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const notoTC = Noto_Sans_TC({ subsets: ["latin"], variable: "--font-sans", weight: ["400","500","700"] });
```

並在 `globals.css` 的 `@theme` 區塊加入：

```css
@theme {
  --font-display: var(--font-display);
  --font-serif:   var(--font-serif);
  --font-mono:    var(--font-mono);
  --font-sans:    var(--font-sans);
}
```

| 使用場景 | 字型 | Tailwind 類別 |
|---|---|---|
| 主標題 / 展示文字 | Playfair Display | `font-[family-name:var(--font-display)]` |
| 內文 / 段落 | Source Serif 4 | `font-[family-name:var(--font-serif)]` |
| 日期 / 標籤 / 數字 | JetBrains Mono | `font-mono` |
| 繁體中文 UI | Noto Sans TC | `font-sans`（預設） |

---

### 邊框圓角

**所有元素圓角一律為 0（零）。**

- 禁止使用 `rounded-*`（`rounded-lg`、`rounded-xl`、`rounded-full` 等）
- 按鈕、卡片、輸入框、徽章全部直角

---

### 陰影

**禁止使用任何 `shadow-*`。**

深度感透過以下方式創造：
- 黑色邊框粗細變化
- 反色（黑底白字）區塊
- 大量留白

---

### 按鈕

```tsx
// 主要按鈕
className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-sm font-medium uppercase tracking-widest hover:bg-white hover:text-black border border-black transition-colors duration-100"

// 次要按鈕（外框）
className="inline-flex items-center gap-2 border-2 border-black text-black bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-100"

// 文字連結按鈕
className="text-black underline-offset-4 hover:underline text-sm tracking-wide"
```

---

### 卡片

```tsx
// 標準卡片
className="bg-white border border-black p-6 hover:bg-black hover:text-white transition-colors duration-100"

// 反色卡片（強調用）
className="bg-black text-white p-6"

// 無邊框卡片（靠留白分隔）
className="p-6 border-t border-black"
```

---

### 輸入框

```tsx
className="w-full bg-white border-0 border-b-2 border-black px-0 py-3 text-black placeholder:text-[#525252] placeholder:italic focus:border-b-4 focus:outline-none transition-all duration-100"
```

---

### 區塊間分隔線

```tsx
// 主要分隔（粗）
<hr className="border-0 border-t-4 border-black" />

// 次要分隔（細）
<hr className="border-0 border-t border-[#E5E5E5]" />
```

---

### 紋理背景（必須套用，避免太平）

**淺底紋（用於白色區塊）**：
```tsx
// 橫線紋理 — 適用一般區塊
<div className="relative">
  <div className="absolute inset-0 pointer-events-none" style={{
    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)",
    backgroundSize: "100% 4px",
    opacity: 0.015
  }} />
  {/* 內容 */}
</div>

// 格線紋理 — 適用特色/服務區塊
style={{
  backgroundImage: "linear-gradient(#00000008 1px, transparent 1px), linear-gradient(90deg, #00000008 1px, transparent 1px)",
  backgroundSize: "40px 40px"
}}

// 斜線紋理 — 適用流程/時間軸區塊
style={{
  backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 40px, #00000008 40px, #00000008 42px)"
}}
```

**反色底紋（用於黑色背景區塊）**：
```tsx
// 垂直線 — 適用統計數字區塊
style={{
  backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 1px, #fff 1px, #fff 2px)",
  backgroundSize: "4px 100%",
  opacity: 0.03
}}

// 放射漸層 — 適用 CTA 區塊
style={{
  backgroundImage: "radial-gradient(circle at top center, #ffffff, transparent 70%)",
  opacity: 0.05
}}
```

---

### 動態效果

- 所有 hover transition 最長 `duration-100`
- 不使用 bounce、slow ease、parallax
- 卡片 hover：整體反色（黑底白字）
- 圖片 hover：邊框加粗 + `scale-105` + 移除灰階（`grayscale → grayscale-0`）
- 連結 hover：底線出現

---

### 版型

```tsx
// 容器
<div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">

// 區塊間距
<section className="py-24 md:py-32 lg:py-40">
```

---

## 執行流程

執行 `/redesign <目標>` 時，按照以下步驟進行：

1. **讀取目標檔案**，理解現有結構與資料來源
2. **確認字型已設定**（`layout.tsx` + `globals.css`）；若未設定，先處理
3. **逐區塊重構**：
   - 移除所有 `rounded-*`、`shadow-*`、彩色 accent（藍色、橘色）
   - 替換按鈕樣式為黑白規範
   - 替換卡片樣式為黑白規範
   - Hero 標題改用 Playfair Display，字級至少 `text-5xl`（桌機 `text-7xl` 以上）
   - Stats 統計區改為黑底白字 + 垂直線紋理
   - 各區塊加入 `<hr className="border-0 border-t-4 border-black" />` 分隔
   - 各白色區塊加入橫線或格線紋理層
4. **保留所有資料邏輯**（props、fetch、server component 結構不變）
5. **執行 `npm run build`** 確認無型別錯誤

---

## 禁止事項清單

| 禁止 | 替代 |
|---|---|
| `rounded-*` | 無（直角） |
| `shadow-*` | 無（邊框取代深度） |
| `bg-blue-*`、`text-blue-*` | `bg-black`、`text-black` |
| `bg-gradient-*` | `bg-black` 或 `bg-[#F5F5F5]` |
| `from-blue-*`、`to-indigo-*` | 禁止漸層 |
| `bg-orange-*` | `bg-black` |
| `text-orange-*` | `text-black` |
| 超過 `duration-100` 的 transition | 縮短或移除 |
| 任何 `animate-bounce`、`animate-pulse`（裝飾用） | 移除 |

---

## 參考風格方向

完成後的視覺感受應接近：
- 高端時尚雜誌（Vogue、Harper's Bazaar）
- 現代藝術展覽手冊
- 建築事務所官網
- 奢侈品牌（Chanel、Bottega Veneta）官方網站

不應有任何「科技新創」或「一般企業網站」的感覺。
