import { NextRequest, NextResponse } from "next/server";
import slugify from "slugify";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const posts = await db.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  try {
    const { title, excerpt, content, category, published } = await req.json();

    if (!title || !excerpt || !content) {
      return NextResponse.json({ error: "請填寫必要欄位" }, { status: 400 });
    }

    const baseSlug = slugify(title, { lower: true, strict: true, locale: "zh" });
    const slug = baseSlug || `post-${Date.now()}`;

    const existing = await db.post.findUnique({ where: { slug } });
    const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

    const post = await db.post.create({
      data: {
        title,
        slug: finalSlug,
        excerpt,
        content,
        category: category ?? "一般",
        published: published ?? false,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json({ error: "伺服器錯誤" }, { status: 500 });
  }
}
