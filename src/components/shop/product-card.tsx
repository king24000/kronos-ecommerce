"use client";

import Link from "next/link";
import { Star, Plus } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart-store";

export function ProductCard({ product }: { product: Product }) {
  const images = JSON.parse(product.images) as string[];
  const primaryImage = images[0];
  const hoverImage = images[1] || images[0];
  const addItem = useCart((s) => s.addItem);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: primaryImage,
      brand: product.brand.name,
    });
  };

  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border bg-card transition-all duration-300 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={primaryImage}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
          loading="lazy"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hoverImage}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.featured && (
            <Badge variant="gold" className="bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive">-{discount}%</Badge>
          )}
        </div>

        {/* Quick add */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-card/95 text-foreground shadow-lg backdrop-blur transition-all duration-300 hover:bg-accent hover:text-accent-foreground md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 opacity-100 translate-y-0"
          aria-label="Add to cart"
        >
          <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {product.brand.name}
        </p>
        <h3 className="mt-0.5 sm:mt-1 line-clamp-1 font-serif text-sm sm:text-base font-semibold leading-snug">
          {product.name}
        </h3>
        <div className="mt-0.5 sm:mt-1 flex flex-wrap items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
          <div className="flex items-center gap-0.5">
            <Star className="h-3 w-3 fill-accent text-accent" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
          <span>·</span>
          <span>{product.reviewCount} reviews</span>
        </div>
        <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-1 sm:gap-2">
          <span className="font-serif text-base sm:text-lg font-semibold">
            {formatPrice(product.price)}
          </span>
          {product.compareAt && (
            <span className="text-xs sm:text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
