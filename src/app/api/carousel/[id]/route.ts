import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { unlink } from "fs/promises";
import path from "path";

interface Params { params: Promise<{ id: string }> }

export async function PUT(req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  const data = await req.json();
  try {
    const image = await db.carouselImage.update({
      where: { id: parseInt(id, 10) },
      data: {
        altText: data.altText ?? null,
        linkUrl: data.linkUrl ?? null,
        sortOrder: data.sortOrder ?? 0,
        active: data.active ?? true,
      },
    });
    return NextResponse.json(image);
  } catch {
    return NextResponse.json({ error: "更新失敗" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  try {
    const image = await db.carouselImage.delete({ where: { id: parseInt(id, 10) } });

    // Clean up the uploaded file if it lives in /uploads/
    if (image.imageUrl.startsWith("/uploads/")) {
      const filePath = path.join(process.cwd(), "public", image.imageUrl);
      await unlink(filePath).catch(() => {});
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "刪除失敗" }, { status: 500 });
  }
}
