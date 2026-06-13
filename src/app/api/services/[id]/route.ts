import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

interface Params { params: Promise<{ id: string }> }

export async function PUT(req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  const data = await req.json();
  try {
    const service = await db.service.update({
      where: { id: parseInt(id, 10) },
      data: {
        title: data.title?.trim(),
        desc: data.desc?.trim(),
        iconName: data.iconName,
        sortOrder: data.sortOrder ?? 0,
        active: data.active ?? true,
      },
    });
    return NextResponse.json(service);
  } catch {
    return NextResponse.json({ error: "更新失敗" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  try {
    await db.service.delete({ where: { id: parseInt(id, 10) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "刪除失敗" }, { status: 500 });
  }
}
