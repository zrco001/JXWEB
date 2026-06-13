import { db } from "@/lib/db";
import Link from "next/link";
import DeletePostButton from "@/components/admin/DeletePostButton";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "文章管理" };

export default async function AdminPostsPage() {
  const posts = await db.post.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">文章管理</h1>
        <Link href="/admin/dashboard/posts/new" className="btn-primary text-sm py-2">
          + 新增文章
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {posts.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-3">📝</div>
            <p>尚無文章，立即新增第一篇！</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-5 py-3.5 text-left font-semibold text-gray-600">標題</th>
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-600">分類</th>
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-600">狀態</th>
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-600">瀏覽</th>
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-600">日期</th>
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-gray-900 max-w-xs truncate">{post.title}</div>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500">{post.category}</td>
                      <td className="px-4 py-3.5">
                        <span className={`badge ${post.published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                          {post.published ? "已發布" : "草稿"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500">{post.viewCount}</td>
                      <td className="px-4 py-3.5 text-gray-400">
                        {new Date(post.createdAt).toLocaleDateString("zh-TW")}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <Link href={`/blog/${post.slug}`} target="_blank" className="text-gray-400 hover:text-blue-600" title="預覽">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </Link>
                          <Link href={`/admin/dashboard/posts/${post.id}/edit`} className="text-gray-400 hover:text-blue-600" title="編輯">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </Link>
                          <DeletePostButton id={post.id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden divide-y divide-gray-100">
              {posts.map((post) => (
                <div key={post.id} className="px-4 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 text-sm leading-snug mb-1">{post.title}</div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`badge text-xs ${post.published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                          {post.published ? "已發布" : "草稿"}
                        </span>
                        <span className="text-xs text-gray-400">{post.category}</span>
                        <span className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString("zh-TW")}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Link href={`/blog/${post.slug}`} target="_blank" className="text-gray-400 hover:text-blue-600" title="預覽">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Link>
                      <Link href={`/admin/dashboard/posts/${post.id}/edit`} className="text-gray-400 hover:text-blue-600" title="編輯">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </Link>
                      <DeletePostButton id={post.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
