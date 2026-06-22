"use client";

import { useState } from "react";
import { Star, Minus, Plus, ShoppingBag, Check, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-store";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductDetail({ product }: { product: Product }) {
  const images = JSON.parse(product.images) as string[];
  const specs = product.specs ? (JSON.parse(product.specs) as Record<string, string>) : {};
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((s) => s.addItem);

  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: images[0],
        brand: product.brand.name,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* ===== Gallery ===== */}
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-xl border bg-secondary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[selectedImage]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          {discount > 0 && (
            <Badge variant="destructive" className="absolute left-4 top-4">
              -{discount}% OFF
            </Badge>
          )}
        </div>
        {images.length > 1 && (
          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  "relative h-20 w-20 overflow-hidden rounded-lg border-2 transition-all",
                  selectedImage === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ===== Info ===== */}
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            {product.brand.name}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold leading-tight md:text-4xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < Math.round(product.rating)
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted"
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount} reviews)
            </span>
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="font-serif text-3xl font-bold">
            {formatPrice(product.price)}
          </span>
          {product.compareAt && (
            <span className="text-xl text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
          {discount > 0 && (
            <Badge variant="destructive">Save {formatPrice(product.compareAt! - product.price)}</Badge>
          )}
        </div>

        <Separator />

        <p className="leading-relaxed text-muted-foreground">{product.description}</p>

        {/* Stock */}
        <div className="flex items-center gap-2 text-sm">
          {product.stock > 0 ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span className="font-medium text-emerald-700">In Stock</span>
              <span className="text-muted-foreground">
                · {product.stock} available
              </span>
            </>
          ) : (
            <span className="font-medium text-destructive">Out of Stock</span>
          )}
        </div>

        {/* Quantity + Add to cart */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center justify-between rounded-md border sm:w-36">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-3 text-muted-foreground hover:text-foreground"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2rem] text-center font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="px-4 py-3 text-muted-foreground hover:text-foreground"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button
            variant={added ? "default" : "gold"}
            size="lg"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {added ? (
              <>
                <Check className="h-5 w-5" /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-5 w-5" /> Add to Cart ·{" "}
                {formatPrice(product.price * quantity)}
              </>
            )}
          </Button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-3 rounded-lg border bg-secondary/30 p-4 text-center">
          {[
            { icon: ShieldCheck, label: "Authentic" },
            { icon: Truck, label: "Free Shipping" },
            { icon: RotateCcw, label: "30-Day Returns" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1.5">
              <item.icon className="h-5 w-5 text-accent" />
              <span className="text-xs font-medium">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Specs */}
        {Object.keys(specs).length > 0 && (
          <div>
            <h3 className="mb-3 font-serif text-lg font-semibold">Specifications</h3>
            <dl className="divide-y rounded-lg border">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="flex justify-between px-4 py-3">
                  <dt className="text-sm font-medium text-muted-foreground">{key}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
