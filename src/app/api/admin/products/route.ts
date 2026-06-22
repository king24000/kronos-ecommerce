import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all products (admin)
export async function GET() {
  const products = await prisma.product.findMany({
    include: { brand: true, category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}

// POST new product
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name, slug, description, price, compareAt, images, specs,
      stock, rating, reviewCount, featured, brandId, categoryId,
    } = body;

    if (!name || !slug || !brandId || !categoryId) {
      return NextResponse.json({ error: "Name, slug, brandId, categoryId required" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description: description || "",
        price: Number(price) || 0,
        compareAt: compareAt ? Number(compareAt) : null,
        images: images || "[]",
        specs: specs || null,
        stock: Number(stock) || 10,
        rating: Number(rating) || 4.5,
        reviewCount: Number(reviewCount) || 0,
        featured: Boolean(featured),
        brandId,
        categoryId,
      },
      include: { brand: true, category: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to create product" }, { status: 500 });
  }
}
