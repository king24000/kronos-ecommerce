import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { ProductsCatalog } from "@/components/shop/products-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collection",
  description: "Browse our full collection of premium branded watches.",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [brands, categories] = await Promise.all([
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="container px-4 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold md:text-4xl">
          The Collection
        </h1>
        <p className="mt-2 text-muted-foreground">
          Explore {brands.length} brands and {categories.length} categories of fine timepieces.
        </p>
      </div>
      <Suspense
        fallback={
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        }
      >
        <ProductsCatalog brands={brands} categories={categories} />
      </Suspense>
    </div>
  );
}
