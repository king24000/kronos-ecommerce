import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Truck, Award, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/types";

export default async function HomePage() {
  const [featured, bestSellers, brands, categories] = await Promise.all([
    prisma.product.findMany({
      where: { featured: true },
      include: { brand: true, category: true },
      take: 8,
      orderBy: { rating: "desc" },
    }),
    prisma.product.findMany({
      include: { brand: true, category: true },
      take: 4,
      orderBy: { reviewCount: "desc" },
    }),
    prisma.brand.findMany(),
    prisma.category.findMany(),
  ]);

  const heroImage =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80";

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-secondary/30">
        <div className="container relative grid items-center gap-8 px-4 py-20 md:grid-cols-2 md:py-28 lg:py-32">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-accent">
              <Award className="h-3.5 w-3.5" />
              Authenticity Guaranteed
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Timeless
              <br />
              <span className="text-gold-gradient">Elegance</span> on
              <br />
              Your Wrist
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Discover a curated collection of luxury and heritage timepieces
              from the world&apos;s most prestigious watchmakers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="gold" size="lg" asChild>
                <Link href="/products">
                  Shop Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/products?brand=rolex">Explore Rolex</Link>
              </Button>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative aspect-square overflow-hidden rounded-2xl border shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImage}
                alt="Luxury watch"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="border-y bg-card">
        <div className="container grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 md:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "100% Authentic", desc: "Every watch verified" },
            { icon: Truck, title: "Free Shipping", desc: "On orders over $500" },
            { icon: RotateCcw, title: "30-Day Returns", desc: "Hassle-free policy" },
            { icon: Award, title: "2-Year Warranty", desc: "On all timepieces" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="rounded-full bg-accent/10 p-2.5">
                <item.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="container px-4 py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Browse by Style
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Shop Categories
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative flex h-32 items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br from-secondary to-secondary/50 text-center transition-all hover:border-accent hover:shadow-lg md:h-40"
            >
              <span className="font-serif text-lg font-semibold capitalize transition-transform group-hover:scale-105 md:text-xl">
                {cat.name}
              </span>
              <ArrowRight className="absolute bottom-3 right-3 h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="bg-secondary/30 py-16">
        <div className="container px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent">
                Handpicked
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                Featured Timepieces
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden items-center gap-1 text-sm font-medium hover:text-accent sm:flex"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p as unknown as Product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRANDS ===== */}
      <section className="container px-4 py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            The Maisons
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Renowned Brands
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/products?brand=${brand.slug}`}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border bg-card p-6 text-center transition-all hover:border-accent hover:shadow-md"
            >
              <span className="font-serif text-lg font-bold tracking-tight transition-colors group-hover:text-accent">
                {brand.name}
              </span>
              {brand.country && (
                <span className="text-xs text-muted-foreground">{brand.country}</span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* ===== BESTSELLERS ===== */}
      <section className="bg-secondary/30 py-16">
        <div className="container px-4">
          <div className="mb-8 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Most Loved
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Bestsellers
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p as unknown as Product} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="gold" size="lg" asChild>
              <Link href="/products">
                Explore Full Collection <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
