import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

interface Params {
  params: Promise<{ id: string }>;
}

export async function PATCH(_req: NextRequest, { params }: Params) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const { id } = await params;
  await db.contact.update({
    where: { id: parseInt(id, 10) },
    data: { read: true },
  });
  return NextResponse.json({ ok: true });
}
