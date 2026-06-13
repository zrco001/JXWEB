import { db } from "@/lib/db";
import ServiceManager from "@/components/admin/ServiceManager";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "服務項目管理" };

export default async function AdminServicesPage() {
  const services = await db.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">服務項目管理</h1>
        <p className="text-sm text-gray-500 mt-1">管理首頁「我們的服務」區塊的項目內容</p>
      </div>
      <ServiceManager initialServices={services} />
    </div>
  );
}
