import LoginForm from "@/components/admin/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "管理員登入" };

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">JX</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">後台管理登入</h1>
          <p className="text-gray-500 text-sm mt-1">請輸入管理員帳號密碼</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
