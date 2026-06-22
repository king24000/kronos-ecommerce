import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductDetail } from "@/components/shop/product-detail";
import { ProductCard } from "@/components/shop/product-card";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { brand: true },
  });
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name}`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { brand: true, category: true },
  });

  if (!product) notFound();

  // Related: same brand or category, excluding current
  const related = await prisma.product.findMany({
    where: {
      OR: [{ brandId: product.brandId }, { categoryId: product.categoryId }],
      NOT: { id: product.id },
    },
    include: { brand: true, category: true },
    take: 4,
  });

  return (
    <div className="container px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-accent">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/products" className="hover:text-accent">Collection</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/products?brand=${product.brand.slug}`} className="hover:text-accent">
          {product.brand.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate font-medium text-foreground">{product.name}</span>
      </nav>

      <ProductDetail
        product={JSON.parse(JSON.stringify(product))}
      />

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-serif text-2xl font-bold md:text-3xl">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p as any} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
