import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/auth";

const MAX_IMAGES = 5;

export async function GET() {
  const images = await db.carouselImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json(images);
}

export async function POST(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const count = await db.carouselImage.count();
  if (count >= MAX_IMAGES)
    return NextResponse.json({ error: `最多只能上傳 ${MAX_IMAGES} 張圖片` }, { status: 400 });

  try {
    const { imageUrl, altText, linkUrl, sortOrder, active } = await req.json();
    if (!imageUrl) return NextResponse.json({ error: "缺少圖片網址" }, { status: 400 });

    const image = await db.carouselImage.create({
      data: {
        imageUrl,
        altText: altText || null,
        linkUrl: linkUrl || null,
        sortOrder: sortOrder ?? count,
        active: active ?? true,
      },
    });
    return NextResponse.json(image, { status: 201 });
  } catch {
    return NextResponse.json({ error: "新增失敗" }, { status: 500 });
  }
}
