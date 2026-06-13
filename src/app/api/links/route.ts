import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const links = await db.externalLink.findMany({
    where: { active: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json(links);
}

export async function POST(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  try {
    const { label, url, description, position, active, sortOrder, openNewTab } =
      await req.json();

    if (!label || !url) {
      return NextResponse.json({ error: "名稱與網址為必填" }, { status: 400 });
    }

    const link = await db.externalLink.create({
      data: {
        label,
        url,
        description: description || null,
        position: position || "header",
        active: active ?? true,
        sortOrder: sortOrder ?? 0,
        openNewTab: openNewTab ?? true,
      },
    });

    return NextResponse.json(link, { status: 201 });
  } catch {
    return NextResponse.json({ error: "伺服器錯誤" }, { status: 500 });
  }
}
