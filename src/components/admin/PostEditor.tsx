"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Post } from "@prisma/client";

const CATEGORIES = ["電腦菜單", "維修教學", "系統優化", "一般"];

interface Props {
  post?: Post;
}

export default function PostEditor({ post }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: post?.title ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    category: post?.category ?? "一般",
    published: post?.published ?? false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);

  const isEdit = !!post;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const url = isEdit ? `/api/posts/${post.id}` : "/api/posts";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "操作失敗");
        return;
      }
      router.push("/admin/dashboard/posts");
      router.refresh();
    } catch {
      setError("連線失敗");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            標題 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="文章標題"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">分類</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            摘要 <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="簡短描述文章內容（顯示在列表頁）"
          />
        </div>

        {/* Content */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-gray-700">
              內容（Markdown）<span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className="text-xs text-blue-600 hover:underline"
            >
              {preview ? "編輯模式" : "預覽"}
            </button>
          </div>
          {preview ? (
            <div className="border border-gray-200 rounded-lg p-4 min-h-64 prose-blog text-sm bg-gray-50">
              <p className="text-gray-400 text-xs mb-2">Markdown 預覽（簡化版）</p>
              <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm leading-relaxed">
                {form.content || "（無內容）"}
              </pre>
            </div>
          ) : (
            <textarea
              required
              rows={16}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-y"
              placeholder="使用 Markdown 語法撰寫文章內容..."
            />
          )}
        </div>

        {/* Published */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="published"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label htmlFor="published" className="text-sm font-medium text-gray-700">
            立即發布（取消勾選則儲存為草稿）
          </label>
        </div>
      </div>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary py-2.5 disabled:opacity-60"
        >
          {loading ? "儲存中..." : isEdit ? "儲存變更" : "新增文章"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-outline py-2.5"
        >
          取消
        </button>
      </div>
    </form>
  );
}
