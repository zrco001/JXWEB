import PostEditor from "@/components/admin/PostEditor";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "新增文章" };

export default function NewPostPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">新增文章</h1>
      <PostEditor />
    </div>
  );
}
