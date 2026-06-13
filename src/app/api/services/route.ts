import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const services = await db.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const data = await req.json();
  if (!data.title?.trim() || !data.desc?.trim()) {
    return NextResponse.json({ error: "標題與說明為必填" }, { status: 400 });
  }

  const service = await db.service.create({
    data: {
      title: data.title.trim(),
      desc: data.desc.trim(),
      iconName: data.iconName ?? "computer",
      sortOrder: data.sortOrder ?? 0,
      active: data.active ?? true,
    },
  });
  return NextResponse.json(service, { status: 201 });
}
