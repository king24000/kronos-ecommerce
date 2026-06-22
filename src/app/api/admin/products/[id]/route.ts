import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET single product
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: { brand: true, category: true },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

// PUT update product
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        price: body.price ? Number(body.price) : undefined,
        compareAt: body.compareAt ? Number(body.compareAt) : null,
        images: body.images,
        specs: body.specs,
        stock: body.stock ? Number(body.stock) : undefined,
        rating: body.rating ? Number(body.rating) : undefined,
        reviewCount: body.reviewCount ? Number(body.reviewCount) : undefined,
        featured: body.featured,
        brandId: body.brandId,
        categoryId: body.categoryId,
      },
      include: { brand: true, category: true },
    });
    return NextResponse.json(product);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Update failed" }, { status: 500 });
  }
}

// DELETE product
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.orderItem.deleteMany({ where: { productId: params.id } });
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Delete failed" }, { status: 500 });
  }
}
