"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { SiteSetting } from "@prisma/client";

interface Props {
  settings: SiteSetting;
}

type Tab = "brand" | "hero" | "contact" | "seo";

const TABS: { key: Tab; label: string }[] = [
  { key: "brand", label: "品牌識別" },
  { key: "hero", label: "首頁橫幅" },
  { key: "contact", label: "聯絡資訊" },
  { key: "seo", label: "SEO 設定" },
];

export default function SettingsForm({ settings }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("brand");
  const [form, setForm] = useState({
    siteName: settings.siteName,
    siteSlogan: settings.siteSlogan,
    logoText: settings.logoText,
    logoImageUrl: settings.logoImageUrl ?? "",
    heroVisible: settings.heroVisible,
    heroTitle: settings.heroTitle,
    heroSubtitle: settings.heroSubtitle,
    heroBadge: settings.heroBadge,
    taxId: settings.taxId,
    phone: settings.phone,
    address: settings.address,
    email: settings.email,
    businessHours: settings.businessHours,
    footerDesc: settings.footerDesc,
    metaDesc: settings.metaDesc,
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function set(key: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const body = { ...form, logoImageUrl: form.logoImageUrl || null, heroVisible: form.heroVisible };
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "儲存失敗");
        return;
      }
      setSaved(true);
      router.refresh();
    } catch {
      setError("連線失敗");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const hintClass = "text-xs text-gray-400 mt-1";

  // Logo preview
  const logoImageValid =
    form.logoImageUrl.startsWith("http://") ||
    form.logoImageUrl.startsWith("https://");

  return (
    <form onSubmit={handleSubmit}>
      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
              tab === t.key
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
        {/* ── 品牌識別 ── */}
        {tab === "brand" && (
          <>
            <div>
              <label className={labelClass}>網站名稱</label>
              <input
                type="text"
                required
                value={form.siteName}
                onChange={(e) => set("siteName", e.target.value)}
                className={inputClass}
                placeholder="JX電腦"
              />
              <p className={hintClass}>顯示在瀏覽器標籤與 LOGO 旁</p>
            </div>

            <div>
              <label className={labelClass}>副標語</label>
              <input
                type="text"
                value={form.siteSlogan}
                onChange={(e) => set("siteSlogan", e.target.value)}
                className={inputClass}
                placeholder="專業維修組裝"
              />
              <p className={hintClass}>顯示在 LOGO 旁（桌機版）</p>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <div className="text-sm font-semibold text-gray-700 mb-4">LOGO 設定</div>

              {/* Logo preview */}
              <div className="flex items-center gap-4 mb-5 p-4 bg-gray-50 rounded-xl">
                <div className="text-xs text-gray-400 w-16 shrink-0">預覽：</div>
                <div className="flex items-center gap-2">
                  {logoImageValid ? (
                    <div className="w-9 h-9 rounded-lg overflow-hidden border border-gray-200">
                      <Image
                        src={form.logoImageUrl}
                        alt="logo"
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {form.logoText || "JX"}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="font-bold text-gray-900">{form.siteName}</span>
                    {form.siteSlogan && (
                      <span className="text-blue-700 ml-1 text-xs font-medium">
                        {form.siteSlogan}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>LOGO 文字（備用）</label>
                  <input
                    type="text"
                    value={form.logoText}
                    onChange={(e) => set("logoText", e.target.value)}
                    className={inputClass}
                    placeholder="JX"
                    maxLength={4}
                  />
                  <p className={hintClass}>未設定圖片時顯示的文字縮寫（最多 4 字）</p>
                </div>

                <div>
                  <label className={labelClass}>LOGO 圖片網址（選填）</label>
                  <input
                    type="url"
                    value={form.logoImageUrl}
                    onChange={(e) => set("logoImageUrl", e.target.value)}
                    className={inputClass}
                    placeholder="https://example.com/logo.png"
                  />
                  <p className={hintClass}>
                    貼上圖片直連網址，建議尺寸 36×36px 以上，支援 PNG/SVG
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── 首頁橫幅 ── */}
        {tab === "hero" && (
          <>
            {/* Visibility toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div>
                <div className="text-sm font-medium text-gray-800">顯示首頁橫幅</div>
                <div className="text-xs text-gray-400 mt-0.5">關閉後前台將不顯示 Hero 區塊</div>
              </div>
              <button
                type="button"
                onClick={() => set("heroVisible", !form.heroVisible)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
                  form.heroVisible ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-checked={form.heroVisible}
                role="switch"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    form.heroVisible ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div>
              <label className={labelClass}>橫幅頂部標籤</label>
              <input
                type="text"
                value={form.heroBadge}
                onChange={(e) => set("heroBadge", e.target.value)}
                className={inputClass}
                placeholder="高雄在地，十年專業服務"
              />
              <p className={hintClass}>顯示在 Hero 上方的綠點標籤文字</p>
            </div>

            <div>
              <label className={labelClass}>主標題</label>
              <textarea
                rows={2}
                value={form.heroTitle}
                onChange={(e) => set("heroTitle", e.target.value)}
                className={`${inputClass} resize-none font-medium`}
                placeholder={"專業電腦維修\n讓每台電腦都健康"}
              />
              <p className={hintClass}>支援換行（第二行會自動以淺色顯示）</p>
            </div>

            <div>
              <label className={labelClass}>副說明文字</label>
              <textarea
                rows={3}
                value={form.heroSubtitle}
                onChange={(e) => set("heroSubtitle", e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </div>
          </>
        )}

        {/* ── 聯絡資訊 ── */}
        {tab === "contact" && (
          <>
            <div>
              <label className={labelClass}>統一編號</label>
              <input
                type="text"
                value={form.taxId}
                onChange={(e) => set("taxId", e.target.value)}
                className={inputClass}
                placeholder="12345678"
                maxLength={8}
              />
              <p className={hintClass}>8 碼統一編號，留空則不顯示</p>
            </div>

            <div>
              <label className={labelClass}>電話</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={inputClass}
                placeholder="(07) 123-4567"
              />
            </div>

            <div>
              <label className={labelClass}>地址</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                className={inputClass}
                placeholder="高雄市三民區建工路 123 號"
              />
            </div>

            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className={inputClass}
                placeholder="service@example.com"
              />
            </div>

            <div>
              <label className={labelClass}>營業時間</label>
              <textarea
                rows={4}
                value={form.businessHours}
                onChange={(e) => set("businessHours", e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder={"週一至週五 11:00 - 19:00\n週六 12:00 - 19:00\n週日公休"}
              />
              <p className={hintClass}>每行一段時間，前台將分行顯示</p>
            </div>

            <div>
              <label className={labelClass}>頁尾介紹文字</label>
              <textarea
                rows={3}
                value={form.footerDesc}
                onChange={(e) => set("footerDesc", e.target.value)}
                className={`${inputClass} resize-none`}
              />
              <p className={hintClass}>顯示在網站底部 LOGO 下方</p>
            </div>
          </>
        )}

        {/* ── SEO ── */}
        {tab === "seo" && (
          <>
            <div>
              <label className={labelClass}>網站描述（Meta Description）</label>
              <textarea
                rows={4}
                value={form.metaDesc}
                onChange={(e) => set("metaDesc", e.target.value)}
                className={`${inputClass} resize-none`}
              />
              <p className={hintClass}>
                建議 120–160 字元，目前：{form.metaDesc.length} 字元
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-sm">
              <div className="text-gray-500 text-xs mb-2 font-medium">Google 搜尋結果預覽</div>
              <div className="text-blue-700 font-medium truncate">{form.siteName}</div>
              <div className="text-green-700 text-xs truncate">https://yoursite.com</div>
              <div className="text-gray-600 text-xs mt-1 line-clamp-2">{form.metaDesc}</div>
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-4">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary py-2.5 disabled:opacity-60"
        >
          {loading ? "儲存中..." : "儲存設定"}
        </button>

        {saved && (
          <span className="text-green-600 text-sm flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            已儲存
          </span>
        )}
        {error && <span className="text-red-600 text-sm">{error}</span>}
      </div>
    </form>
  );
}
