"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ExternalLink } from "@prisma/client";

const POSITIONS = ["header", "homepage", "footer"];

interface Props {
  initialLinks: ExternalLink[];
  positionLabels: Record<string, string>;
}

const emptyForm = {
  label: "",
  url: "",
  description: "",
  position: "header",
  active: true,
  sortOrder: 0,
  openNewTab: true,
};

export default function LinkManagerClient({ initialLinks, positionLabels }: Props) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function openNew() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
    setError("");
  }

  function openEdit(link: ExternalLink) {
    setForm({
      label: link.label,
      url: link.url,
      description: link.description ?? "",
      position: link.position,
      active: link.active,
      sortOrder: link.sortOrder,
      openNewTab: link.openNewTab,
    });
    setEditingId(link.id);
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const url = editingId ? `/api/links/${editingId}` : "/api/links";
      const method = editingId ? "PUT" : "POST";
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
      setShowForm(false);
      setEditingId(null);
      router.refresh();
    } catch {
      setError("連線失敗");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("確定要刪除這個連結嗎？")) return;
    const res = await fetch(`/api/links/${id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
    else alert("刪除失敗");
  }

  async function toggleActive(link: ExternalLink) {
    await fetch(`/api/links/${link.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...link, active: !link.active }),
    });
    router.refresh();
  }

  const positionColor: Record<string, string> = {
    header: "bg-blue-100 text-blue-700",
    homepage: "bg-purple-100 text-purple-700",
    footer: "bg-gray-100 text-gray-600",
  };

  return (
    <>
      {/* Add Button */}
      <div className="mb-4">
        <button onClick={openNew} className="btn-primary text-sm py-2">
          + 新增外部連結
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-blue-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            {editingId ? "編輯連結" : "新增外部連結"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  顯示名稱 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="例：線上商城"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  目標網址 <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                描述（選填，顯示於首頁卡片）
              </label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="簡短說明此連結的用途"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  顯示位置
                </label>
                <select
                  value={form.position}
                  onChange={(e) => setForm({ ...form, position: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  {POSITIONS.map((p) => (
                    <option key={p} value={p}>
                      {positionLabels[p]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  排序（數字越小越前面）
                </label>
                <input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm({ ...form, sortOrder: parseInt(e.target.value, 10) || 0 })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-col gap-2 pt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.openNewTab}
                    onChange={(e) => setForm({ ...form, openNewTab: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">在新分頁開啟</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">啟用</span>
                </label>
              </div>
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary text-sm py-2 disabled:opacity-60"
              >
                {loading ? "儲存中..." : editingId ? "儲存變更" : "新增連結"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-outline text-sm py-2"
              >
                取消
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Links Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {initialLinks.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-3">🔗</div>
            <p>尚無外部連結，點擊上方按鈕新增</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-5 py-3.5 text-left font-semibold text-gray-600">名稱 / 網址</th>
                <th className="px-4 py-3.5 text-left font-semibold text-gray-600">位置</th>
                <th className="px-4 py-3.5 text-left font-semibold text-gray-600">狀態</th>
                <th className="px-4 py-3.5 text-left font-semibold text-gray-600">排序</th>
                <th className="px-4 py-3.5 text-left font-semibold text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {initialLinks.map((link) => (
                <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-gray-900">{link.label}</div>
                    <div className="text-xs text-gray-400 truncate max-w-xs mt-0.5">
                      {link.url}
                    </div>
                    {link.description && (
                      <div className="text-xs text-gray-500 mt-0.5 truncate max-w-xs">
                        {link.description}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`badge ${positionColor[link.position] ?? "bg-gray-100 text-gray-600"}`}>
                      {positionLabels[link.position] ?? link.position}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => toggleActive(link)}
                      className={`badge cursor-pointer transition-colors ${
                        link.active
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      {link.active ? "啟用" : "停用"}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{link.sortOrder}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-blue-600"
                        title="開啟連結"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                      <button
                        onClick={() => openEdit(link)}
                        className="text-gray-400 hover:text-blue-600"
                        title="編輯"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="text-gray-400 hover:text-red-500"
                        title="刪除"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
