import { db } from "@/lib/db";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "總覽" };

export default async function DashboardPage() {
  const [postCount, publishedCount, contactCount, unreadCount] =
    await Promise.all([
      db.post.count(),
      db.post.count({ where: { published: true } }),
      db.contact.count(),
      db.contact.count({ where: { read: false } }),
    ]);

  const recentPosts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const stats = [
    { label: "總文章數", value: postCount, sub: `${publishedCount} 篇已發布`, color: "bg-blue-500" },
    { label: "留言訊息", value: contactCount, sub: `${unreadCount} 則未讀`, color: "bg-indigo-500" },
  ];

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">總覽</h1>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`inline-flex w-10 h-10 ${s.color} rounded-lg items-center justify-center mb-3`}>
              <span className="text-white font-bold text-lg">{s.value}</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{s.value}</div>
            <div className="text-sm font-medium text-gray-700 mt-1">{s.label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">快速操作</h2>
        <div className="flex gap-3 flex-wrap">
          <Link href="/admin/dashboard/posts/new" className="btn-primary text-sm py-2">
            + 新增文章
          </Link>
          <Link href="/admin/dashboard/contacts" className="btn-outline text-sm py-2">
            查看留言
          </Link>
          <Link href="/" target="_blank" className="btn-outline text-sm py-2">
            預覽網站 ↗
          </Link>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">最近文章</h2>
          <Link href="/admin/dashboard/posts" className="text-sm text-blue-600 hover:underline">
            查看全部
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recentPosts.map((post) => (
            <div key={post.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 text-sm truncate">{post.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {new Date(post.createdAt).toLocaleDateString("zh-TW")} · {post.category}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`badge text-xs ${post.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                  {post.published ? "已發布" : "草稿"}
                </span>
                <Link
                  href={`/admin/dashboard/posts/${post.id}/edit`}
                  className="text-xs text-blue-600 hover:underline"
                >
                  編輯
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
