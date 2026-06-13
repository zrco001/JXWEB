import { getSettings } from "@/lib/settings";
import SettingsForm from "@/components/admin/SettingsForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "網站設定" };

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">網站設定</h1>
        <p className="text-sm text-gray-500 mt-1">
          修改後即時反映到所有前台頁面
        </p>
      </div>
      <SettingsForm settings={settings} />
    </div>
  );
}
