import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import PostEditor from "@/components/admin/PostEditor";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "編輯文章" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await db.post.findUnique({ where: { id: parseInt(id, 10) } });
  if (!post) notFound();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">編輯文章</h1>
      <PostEditor post={post} />
    </div>
  );
}
