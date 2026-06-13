import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";

export async function GET() {
  const settings = await getSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  try {
    const body = await req.json();

    const settings = await db.siteSetting.upsert({
      where: { id: 1 },
      create: { id: 1, ...body },
      update: body,
    });

    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: "儲存失敗" }, { status: 500 });
  }
}
