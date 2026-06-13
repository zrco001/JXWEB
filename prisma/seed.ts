import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Site settings (upsert so re-running seed won't overwrite admin changes)
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  // Admin account
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.admin.upsert({
    where: { email: "admin@jxweb.com" },
    update: {},
    create: {
      email: "admin@jxweb.com",
      password: hashedPassword,
    },
  });

  // Blog posts
  const posts = [
    {
      title: "2024年最熱門組裝菜單推薦：兩萬元內高CP值主機",
      slug: "2024-best-pc-build-under-20k",
      excerpt: "預算兩萬元以內，如何組裝一台兼顧文書、遊戲與日常使用的高效能電腦？本篇整理最新零件報價與實測建議。",
      content: `## 前言

預算有限不代表性能就要妥協。本篇將以兩萬元為上限，為大家規劃一套兼顧效能與穩定性的電腦組裝菜單。

## 核心零件清單

| 零件 | 型號 | 價格 |
|------|------|------|
| CPU | AMD Ryzen 5 7600 | ~NT$ 4,500 |
| 主機板 | B650M 系列 | ~NT$ 4,000 |
| 記憶體 | DDR5 16GB x2 | ~NT$ 2,800 |
| 固態硬碟 | 1TB NVMe Gen4 | ~NT$ 2,000 |
| 顯示卡 | RX 7600 | ~NT$ 6,000 |
| 電源供應器 | 650W 80+ Bronze | ~NT$ 1,500 |
| 機殼 | 中塔 ATX | ~NT$ 1,200 |

**合計約 NT$ 22,000**（可依當月行情微調）

## 效能評估

這套配置適合：
- 日常文書辦公
- 1080p 遊戲（高畫質）
- 輕度影片剪輯
- 多工視窗使用

## 小結

以這個預算來說，選擇 AMD 平台是目前性價比最高的方案。若未來想升級，B650 主機板也有良好的擴充空間。`,
      category: "電腦菜單",
      published: true,
      viewCount: 342,
    },
    {
      title: "筆電電池膨脹怎麼辦？自己換還是送修比較好？",
      slug: "laptop-battery-swelling-repair-guide",
      excerpt: "筆電使用三年以上，電池膨脹是常見問題。本文分析自行更換與送修的優缺點，以及更換電池的注意事項。",
      content: `## 電池膨脹的成因

鋰電池老化後內部電解液分解，產生氣體導致電池鼓脹。常見跡象：

- 筆電底部明顯凸起
- 觸控板被頂起
- 電池續航大幅縮短

## 危險性評估

膨脹電池若繼續使用，有可能：
1. **破裂漏液**，腐蝕主機板
2. **起火燃燒**，造成人員或財物損傷
3. **擠壓零件**，損壞其他元件

**建議：發現膨脹應立即停止充電使用，儘快更換。**

## 自行更換 vs. 送修

### 自行更換
- ✅ 費用較低（僅電池成本）
- ✅ 可選擇副廠電池降低成本
- ❌ 需要拆機經驗，風險自負
- ❌ 若操作不當可能損傷其他零件

### 送修（推薦）
- ✅ 由專業技師處理，安全有保障
- ✅ 可確認其他零件狀況
- ✅ 享有維修保固
- ❌ 需支付工錢

## 更換費用參考

一般筆電更換電池（含零件及工資）約 **NT$ 1,500 ~ 3,500**，依機型而異。

## 結語

電池膨脹不可輕忽。若您不熟悉拆機流程，建議交由專業人員處理，保障安全也避免造成更大損失。`,
      category: "維修教學",
      published: true,
      viewCount: 218,
    },
    {
      title: "Windows 11 系統更新後電腦變慢？五個優化技巧",
      slug: "windows-11-slow-after-update-optimization",
      excerpt: "許多使用者反映 Windows 11 更新後電腦明顯變慢，本篇提供五個實用優化技巧，幫助你恢復流暢使用體驗。",
      content: `## 問題背景

Windows 11 每次大型更新後，部分使用者會發現系統明顯變慢，原因可能包括：背景服務增加、索引重建、驅動相容問題等。

## 五個優化技巧

### 1. 停用不必要的開機自啟動程式
打開「工作管理員」→「啟動應用程式」，停用非必要程式。

### 2. 調整電源計畫
控制台 → 電源選項 → 選擇「高效能」（桌機適用）

### 3. 清理暫存檔
按 \`Win + R\` 輸入 \`%temp%\`，刪除所有暫存檔案。

### 4. 更新驅動程式
特別是顯示卡和晶片組驅動，確保與新版 Windows 相容。

### 5. 停用視覺效果
系統內容 → 進階 → 效能設定 → 調整成最佳效能。

## 進階處理

若以上方法無效，可考慮：
- 執行 SFC 掃描（系統檔案修復）
- 重設此電腦（保留個人檔案）
- 考慮升級 RAM 至 16GB

## 結語

大多數情況下，以上步驟可有效改善 Windows 11 更新後的效能問題。若問題持續，歡迎帶機至本店進行診斷。`,
      category: "系統優化",
      published: true,
      viewCount: 156,
    },
    {
      title: "固態硬碟（SSD）壽命快到了嗎？如何查看健康狀態",
      slug: "ssd-health-check-lifespan",
      excerpt: "SSD 不像傳統硬碟有明顯噪音警示，壽命到了可能直接無預警損壞。本文教你如何用免費軟體查看 SSD 健康狀態。",
      content: `## 為什麼 SSD 健康監控很重要

SSD 採用快閃記憶體儲存，每個記憶體單元都有一定的寫入次數上限（P/E Cycle）。當達到上限後，SSD 可能：

- 無法正常寫入新資料
- 突然無法辨識
- 資料損毀或遺失

## 推薦工具

### CrystalDiskInfo（免費）
- 支援大多數 SSD 品牌
- 顯示溫度、寫入量、健康狀態
- 可設定警告通知

### 廠商原廠工具
- Samsung Magician（三星）
- Kingston SSD Manager（金士頓）
- WD Dashboard（威騰）

## 重要健康指標

| S.M.A.R.T. 屬性 | 說明 |
|----------------|------|
| Wear Leveling Count | 寫入平均值，越低代表越老化 |
| Total Bytes Written | 總寫入量 |
| Power On Hours | 累計使用時間 |
| Reallocated Sectors | 重新分配的壞塊數量 |

## 健康狀態判讀

- **良好（Good）**：正常使用
- **注意（Caution）**：建議備份資料
- **不良（Bad）**：立即備份，儘快更換

## 備份建議

即使 SSD 顯示健康，也建議定期備份重要資料。儲存裝置隨時可能故障，資料無價。`,
      category: "維修教學",
      published: true,
      viewCount: 93,
    },
    {
      title: "顯示卡選購指南：RTX 4060 vs RX 7600，誰更值得買？",
      slug: "gpu-comparison-rtx4060-vs-rx7600",
      excerpt: "中階顯示卡一直是大多數玩家的首選，本篇對比 NVIDIA RTX 4060 與 AMD RX 7600 在各方面的表現，幫助你做出最佳選擇。",
      content: `## 規格對比

| 規格 | RTX 4060 | RX 7600 |
|------|----------|---------|
| 架構 | Ada Lovelace | RDNA 3 |
| VRAM | 8GB GDDR6 | 8GB GDDR6 |
| TDP | 115W | 165W |
| 台灣售價 | ~NT$ 8,500 | ~NT$ 6,500 |

## 效能測試（1080p 高畫質）

| 遊戲 | RTX 4060 | RX 7600 |
|------|----------|---------|
| 電馭叛客 2077 | 85 FPS | 78 FPS |
| 地平線 西方禁地 | 102 FPS | 95 FPS |
| F1 2023 | 145 FPS | 140 FPS |

## RTX 4060 優點
- DLSS 3 Frame Generation 技術
- 更低功耗，散熱壓力小
- 光線追蹤效能領先
- AV1 硬體編解碼

## RX 7600 優點
- 售價更低，CP 值更高
- Rebar 技術在部分遊戲表現更好
- AMD Software 軟體功能豐富

## 結論

若預算充裕、在意光追或使用 DLSS，選 **RTX 4060**。
若追求最高性價比、不在意光追，選 **RX 7600**。`,
      category: "電腦菜單",
      published: true,
      viewCount: 427,
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  // External links (reset on each seed)
  await prisma.externalLink.deleteMany();
  const externalLinks = [
    {
      label: "線上商城",
      url: "https://soeasy.pengran.com.tw/",
      description: "前往我們的線上購物平台，選購電腦零件與周邊",
      position: "homepage",
      active: true,
      sortOrder: 0,
      openNewTab: true,
    },
    {
      label: "線上商城",
      url: "https://soeasy.pengran.com.tw/",
      description: "線上購物",
      position: "header",
      active: true,
      sortOrder: 0,
      openNewTab: true,
    },
    {
      label: "線上商城",
      url: "https://soeasy.pengran.com.tw/",
      description: "線上購物",
      position: "footer",
      active: true,
      sortOrder: 0,
      openNewTab: true,
    },
  ];

  for (const link of externalLinks) {
    await prisma.externalLink.create({ data: link });
  }

  console.log("✅ Seed completed!");
  console.log("   Admin: admin@jxweb.com / admin123");
  console.log(`   Posts: ${posts.length} articles created`);
  console.log(`   External links: ${externalLinks.length} links created`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
