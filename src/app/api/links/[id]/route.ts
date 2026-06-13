import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

interface Params {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  const data = await req.json();

  try {
    const link = await db.externalLink.update({
      where: { id: parseInt(id, 10) },
      data: {
        label: data.label,
        url: data.url,
        description: data.description ?? null,
        position: data.position,
        active: data.active,
        sortOrder: data.sortOrder ?? 0,
        openNewTab: data.openNewTab ?? true,
      },
    });
    return NextResponse.json(link);
  } catch {
    return NextResponse.json({ error: "更新失敗" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  try {
    await db.externalLink.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "刪除失敗" }, { status: 500 });
  }
}
