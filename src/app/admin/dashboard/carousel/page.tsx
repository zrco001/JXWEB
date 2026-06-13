import { db } from "@/lib/db";
import CarouselManager from "@/components/admin/CarouselManager";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "輪播圖片管理" };

export default async function AdminCarouselPage() {
  const images = await db.carouselImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">輪播圖片管理</h1>
        <p className="text-sm text-gray-500 mt-1">
          最多上傳 5 張，圖片將顯示在網站首頁輪播區塊
        </p>
      </div>
      <CarouselManager initialImages={images} />
    </div>
  );
}
