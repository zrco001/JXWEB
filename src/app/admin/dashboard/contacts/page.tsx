import { db } from "@/lib/db";
import MarkReadButton from "@/components/admin/MarkReadButton";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "留言管理" };

export default async function AdminContactsPage() {
  const contacts = await db.contact.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">留言管理</h1>

      {contacts.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center text-gray-400">
          <div className="text-4xl mb-3">📭</div>
          <p>尚無留言訊息</p>
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((c) => (
            <div
              key={c.id}
              className={`bg-white rounded-xl shadow-sm border p-5 ${
                c.read ? "border-gray-100" : "border-blue-300 ring-1 ring-blue-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {!c.read && (
                      <span className="badge bg-blue-600 text-white text-xs">新訊息</span>
                    )}
                    <span className="font-semibold text-gray-900">{c.name}</span>
                    <span className="text-gray-400">·</span>
                    <span className="text-sm text-gray-500">{c.subject}</span>
                  </div>
                  <div className="text-sm text-gray-500 mb-2">
                    {c.email}
                    {c.phone && ` · ${c.phone}`}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{c.message}</p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-xs text-gray-400 mb-2">
                    {new Date(c.createdAt).toLocaleDateString("zh-TW")}
                  </div>
                  {!c.read && <MarkReadButton id={c.id} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
