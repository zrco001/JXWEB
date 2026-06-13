import { db } from "@/lib/db";
import type { SiteSetting } from "@prisma/client";

// Defaults matching the Prisma schema defaults — used before first DB write
export const DEFAULT_SETTINGS: Omit<SiteSetting, "id" | "updatedAt"> = {
  siteName: "JX電腦",
  siteSlogan: "專業維修組裝",
  logoText: "JX",
  logoImageUrl: null,
  heroVisible: true,
  heroTitle: "專業電腦維修\n讓每台電腦都健康",
  heroSubtitle: "提供電腦維修、組裝、升級、重灌等全方位服務。免費診斷，透明報價，快速完修。",
  heroBadge: "高雄在地，十年專業服務",
  taxId: "",
  phone: "(07) 123-4567",
  address: "高雄市三民區建工路 123 號",
  email: "service@jxweb.com",
  businessHours: "週一至週五 11:00 - 19:00\n週六 12:00 - 19:00\n週日公休",
  footerDesc: "專業電腦維修與組裝服務，十年以上維修經驗，提供最優質的售後服務與技術支援。",
  metaDesc: "專業電腦維修、組裝、升級服務。提供最新電腦菜單推薦與電腦知識部落格，超過十年維修經驗。",
};

export async function getSettings(): Promise<SiteSetting> {
  const settings = await db.siteSetting.findFirst({ where: { id: 1 } });
  if (settings) return settings;

  // First run: auto-create the single settings row
  return db.siteSetting.create({ data: { id: 1 } });
}
