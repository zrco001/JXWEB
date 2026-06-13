import { db } from "@/lib/db";
import type { Metadata } from "next";
import LinkManagerClient from "@/components/admin/LinkManagerClient";

export const metadata: Metadata = { title: "外部連結管理" };

const POSITION_LABELS: Record<string, string> = {
  header: "導覽列",
  homepage: "首頁",
  footer: "頁尾",
};

export default async function AdminLinksPage() {
  const links = await db.externalLink.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">外部連結管理</h1>
          <p className="text-sm text-gray-500 mt-1">
            設定顯示在前台的外部連結，例如線上商城、社群媒體等
          </p>
        </div>
      </div>

      {/* Position Guide */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {Object.entries(POSITION_LABELS).map(([key, label]) => (
          <div key={key} className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
            <div className="font-semibold text-blue-800">{label}</div>
            <div className="text-xs text-blue-500 mt-1">position = &quot;{key}&quot;</div>
            <div className="text-xs text-gray-500 mt-2">
              {key === "header" && "出現在上方導覽列右側"}
              {key === "homepage" && "出現在首頁服務區塊下方"}
              {key === "footer" && "出現在頁尾快速連結"}
            </div>
          </div>
        ))}
      </div>

      <LinkManagerClient initialLinks={links} positionLabels={POSITION_LABELS} />
    </div>
  );
}
