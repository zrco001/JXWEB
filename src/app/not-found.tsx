import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-8xl font-bold text-gray-200 mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">找不到頁面</h1>
        <p className="text-gray-500 mb-8">您要找的頁面不存在或已被移除</p>
        <Link href="/" className="btn-primary">
          返回首頁
        </Link>
      </div>
    </div>
  );
}
