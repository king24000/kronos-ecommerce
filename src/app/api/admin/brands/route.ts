import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const brands = await prisma.brand.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(brands);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.name || !body.slug) {
      return NextResponse.json({ error: "Name and slug required" }, { status: 400 });
    }
    const brand = await prisma.brand.create({
      data: {
        name: body.name,
        slug: body.slug,
        country: body.country || null,
        description: body.description || null,
      },
    });
    return NextResponse.json(brand, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 });
  }
}
