"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { CarouselImage } from "@prisma/client";

const MAX = 5;

interface SlotProps {
  index: number;
  image?: CarouselImage;
  onUploaded: () => void;
}

function Slot({ index, image, onUploaded }: SlotProps) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [altText, setAltText] = useState(image?.altText ?? "");
  const [linkUrl, setLinkUrl] = useState(image?.linkUrl ?? "");
  const [active, setActive] = useState(image?.active ?? true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);

      const upRes = await fetch("/api/upload", { method: "POST", body: fd });
      if (!upRes.ok) {
        const d = await upRes.json();
        setError(d.error ?? "上傳失敗");
        return;
      }
      const { url } = await upRes.json();

      const createRes = await fetch("/api/carousel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: url, sortOrder: index }),
      });
      if (!createRes.ok) {
        const d = await createRes.json();
        setError(d.error ?? "新增失敗");
        return;
      }
      onUploaded();
      router.refresh();
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSave() {
    if (!image) return;
    setSaving(true);
    await fetch(`/api/carousel/${image.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ altText, linkUrl, active, sortOrder: image.sortOrder }),
    });
    setSaving(false);
    setEditOpen(false);
    router.refresh();
  }

  async function handleDelete() {
    if (!image || !confirm("確定刪除這張圖片？")) return;
    await fetch(`/api/carousel/${image.id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Slot header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <span className="text-sm font-semibold text-gray-700">圖片 {index + 1}</span>
        {image && (
          <div className="flex items-center gap-2">
            <span className={`badge text-xs ${image.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
              {image.active ? "顯示中" : "已隱藏"}
            </span>
            <button onClick={() => setEditOpen(!editOpen)} className="text-xs text-blue-600 hover:underline">
              設定
            </button>
            <button onClick={handleDelete} className="text-xs text-red-500 hover:underline">
              刪除
            </button>
          </div>
        )}
      </div>

      {/* Image area */}
      <div className="relative aspect-[16/6] bg-gray-100">
        {image ? (
          <Image
            src={image.imageUrl}
            alt={image.altText ?? `輪播圖片 ${index + 1}`}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <>
                <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                <span className="text-sm">上傳中...</span>
              </>
            ) : (
              <>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm font-medium">點擊上傳圖片</span>
                <span className="text-xs">JPG / PNG / WebP，最大 5MB</span>
              </>
            )}
          </button>
        )}

        {/* Replace button when image exists */}
        {image && (
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/80 text-white text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
          >
            {uploading ? "上傳中..." : "更換圖片"}
          </button>
        )}
      </div>

      {error && <p className="text-red-600 text-xs px-4 py-2">{error}</p>}

      {/* Edit panel */}
      {editOpen && image && (
        <div className="px-4 py-4 border-t border-gray-100 space-y-3 bg-gray-50">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">替代文字（Alt）</label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="圖片描述，有助於 SEO"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">點擊連結（選填）</label>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-gray-700">顯示在前台</span>
          </label>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary text-xs py-1.5 disabled:opacity-60"
            >
              {saving ? "儲存中..." : "儲存"}
            </button>
            <button onClick={() => setEditOpen(false)} className="btn-outline text-xs py-1.5">
              取消
            </button>
          </div>
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}

interface Props {
  initialImages: CarouselImage[];
}

export default function CarouselManager({ initialImages }: Props) {
  const [refreshKey, setRefreshKey] = useState(0);
  const slots = Array.from({ length: MAX });

  return (
    <div className="space-y-4">
      {/* Tip */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-700 flex items-start gap-2">
        <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>建議圖片比例 <strong>16:6</strong>（例如 1920×720px），已上傳 <strong>{initialImages.length} / {MAX}</strong> 張</span>
      </div>

      {slots.map((_, i) => (
        <Slot
          key={`${i}-${refreshKey}`}
          index={i}
          image={initialImages[i]}
          onUploaded={() => setRefreshKey((k) => k + 1)}
        />
      ))}
    </div>
  );
}
