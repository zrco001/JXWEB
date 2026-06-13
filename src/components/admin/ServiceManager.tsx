"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Service } from "@prisma/client";
import { SERVICE_ICONS } from "@/lib/serviceIcons";

interface Props {
  initialServices: Service[];
}

const EMPTY = { title: "", desc: "", iconName: "computer", sortOrder: 0, active: true };

export default function ServiceManager({ initialServices }: Props) {
  const router = useRouter();
  const [services, setServices] = useState(initialServices);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function openNew() {
    setForm({ ...EMPTY, sortOrder: services.length });
    setEditingId("new");
    setError("");
  }

  function openEdit(s: Service) {
    setForm({ title: s.title, desc: s.desc, iconName: s.iconName, sortOrder: s.sortOrder, active: s.active });
    setEditingId(s.id);
    setError("");
  }

  function cancel() {
    setEditingId(null);
    setError("");
  }

  async function handleSave() {
    if (!form.title.trim() || !form.desc.trim()) {
      setError("標題與說明為必填");
      return;
    }
    setSaving(true);
    setError("");
    try {
      if (editingId === "new") {
        const res = await fetch("/api/services", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) { const d = await res.json(); setError(d.error ?? "新增失敗"); return; }
      } else {
        const res = await fetch(`/api/services/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) { const d = await res.json(); setError(d.error ?? "儲存失敗"); return; }
      }
      setEditingId(null);
      router.refresh();
      // Re-fetch to update local list
      const updated = await fetch("/api/services").then((r) => r.json());
      setServices(updated);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("確定刪除此服務項目？")) return;
    await fetch(`/api/services/${id}`, { method: "DELETE" });
    setServices((prev) => prev.filter((s) => s.id !== id));
    router.refresh();
  }

  async function toggleActive(s: Service) {
    await fetch(`/api/services/${s.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...s, active: !s.active }),
    });
    setServices((prev) => prev.map((item) => item.id === s.id ? { ...item, active: !item.active } : item));
    router.refresh();
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="space-y-4">
      {/* Info */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-700 flex items-start gap-2">
        <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>目前共 <strong>{services.filter(s => s.active).length}</strong> 項服務顯示於前台。若無任何資料，前台將顯示預設服務。</span>
      </div>

      {/* Service list */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {services.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">尚未新增任何服務，點擊下方按鈕新增</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {services.map((s) => (
              <div key={s.id}>
                {/* View row */}
                {editingId !== s.id && (
                  <div className="flex items-center gap-4 px-4 py-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-700 shrink-0 text-xs font-bold">
                      {SERVICE_ICONS.find(i => i.key === s.iconName)?.label ?? s.iconName}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 text-sm truncate">{s.title}</div>
                      <div className="text-xs text-gray-400 truncate mt-0.5">{s.desc}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`badge text-xs ${s.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {s.active ? "顯示" : "隱藏"}
                      </span>
                      <button onClick={() => toggleActive(s)} className="text-xs text-gray-400 hover:text-blue-600">
                        {s.active ? "隱藏" : "顯示"}
                      </button>
                      <button onClick={() => openEdit(s)} className="text-xs text-blue-600 hover:underline">編輯</button>
                      <button onClick={() => handleDelete(s.id)} className="text-xs text-red-500 hover:underline">刪除</button>
                    </div>
                  </div>
                )}

                {/* Edit row */}
                {editingId === s.id && (
                  <EditForm
                    form={form}
                    setForm={setForm}
                    saving={saving}
                    error={error}
                    onSave={handleSave}
                    onCancel={cancel}
                    inputClass={inputClass}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New form */}
      {editingId === "new" && (
        <div className="bg-white rounded-xl border border-blue-200">
          <div className="px-4 py-3 bg-blue-50 border-b border-blue-100 text-sm font-semibold text-blue-800">新增服務項目</div>
          <EditForm
            form={form}
            setForm={setForm}
            saving={saving}
            error={error}
            onSave={handleSave}
            onCancel={cancel}
            inputClass={inputClass}
          />
        </div>
      )}

      {editingId !== "new" && (
        <button onClick={openNew} className="btn-primary text-sm py-2">
          + 新增服務項目
        </button>
      )}
    </div>
  );
}

type FormState = { title: string; desc: string; iconName: string; sortOrder: number; active: boolean };

interface EditFormProps {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  saving: boolean;
  error: string;
  onSave: () => void;
  onCancel: () => void;
  inputClass: string;
}

function EditForm({ form, setForm, saving, error, onSave, onCancel, inputClass }: EditFormProps) {
  return (
    <div className="px-4 py-4 space-y-3">
      {/* Icon picker */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-2">選擇圖示</label>
        <div className="flex flex-wrap gap-2">
          {SERVICE_ICONS.map((icon) => (
            <button
              key={icon.key}
              type="button"
              onClick={() => setForm((f) => ({ ...f, iconName: icon.key }))}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg border text-xs transition-colors ${
                form.iconName === icon.key
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              <span className="w-5 h-5 text-current [&>svg]:w-5 [&>svg]:h-5">{icon.node}</span>
              {icon.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">服務名稱 *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className={inputClass}
            placeholder="例：電腦維修"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">排序</label>
          <input
            type="number"
            value={form.sortOrder}
            onChange={(e) => setForm((f) => ({ ...f, sortOrder: parseInt(e.target.value) || 0 }))}
            className={inputClass}
            min={0}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">服務說明 *</label>
        <textarea
          rows={2}
          value={form.desc}
          onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
          className={`${inputClass} resize-none`}
          placeholder="簡短描述此服務內容"
        />
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={form.active}
          onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
          className="w-4 h-4 text-blue-600 rounded"
        />
        <span className="text-sm text-gray-700">顯示在前台</span>
      </label>

      {error && <p className="text-red-600 text-xs">{error}</p>}

      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="btn-primary text-xs py-1.5 disabled:opacity-60">
          {saving ? "儲存中..." : "儲存"}
        </button>
        <button onClick={onCancel} className="btn-outline text-xs py-1.5">取消</button>
      </div>
    </div>
  );
}
