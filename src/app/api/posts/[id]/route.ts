import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const post = await db.post.findUnique({ where: { id: parseInt(id, 10) } });
  if (!post) return NextResponse.json({ error: "找不到文章" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  const data = await req.json();

  try {
    const post = await db.post.update({
      where: { id: parseInt(id, 10) },
      data: {
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        category: data.category,
        published: data.published,
      },
    });
    return NextResponse.json(post);
  } catch {
    return NextResponse.json({ error: "更新失敗" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  try {
    await db.post.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "刪除失敗" }, { status: 500 });
  }
}
