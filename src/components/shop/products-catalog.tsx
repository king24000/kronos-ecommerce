"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X, Check } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product, Brand, Category } from "@/lib/types";

interface Props {
  brands: Brand[];
  categories: Category[];
}

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Popular" },
];

export function ProductsCatalog({ brands, categories }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Read current filters from URL
  const activeBrand = searchParams.get("brand") || "";
  const activeCategory = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "featured";

  // Update a single URL param
  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Fetch products whenever filters change
  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      const qs = new URLSearchParams();
      if (activeBrand) qs.set("brand", activeBrand);
      if (activeCategory) qs.set("category", activeCategory);
      if (search) qs.set("search", search);
      if (sort && sort !== "featured") qs.set("sort", sort);
      const res = await fetch(`/api/products?${qs.toString()}`);
      const data = await res.json();
      if (!cancelled) {
        setProducts(data);
        setLoading(false);
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [activeBrand, activeCategory, search, sort]);

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
  };

  const hasActiveFilters = activeBrand || activeCategory || search;

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Brands */}
      <div>
        <h3 className="mb-3 font-serif text-sm font-semibold uppercase tracking-wider">
          Brand
        </h3>
        <div className="space-y-2">
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() =>
                updateParam("brand", activeBrand === b.slug ? null : b.slug)
              }
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-secondary",
                activeBrand === b.slug && "bg-secondary font-medium text-accent"
              )}
            >
              {b.name}
              {activeBrand === b.slug && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="mb-3 font-serif text-sm font-semibold uppercase tracking-wider">
          Category
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() =>
                updateParam("category", activeCategory === c.slug ? null : c.slug)
              }
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                activeCategory === c.slug
                  ? "border-accent bg-accent text-accent-foreground"
                  : "hover:border-accent hover:text-accent"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-32">
          <FilterContent />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        {/* Top bar: search + sort */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search watches..."
              defaultValue={search}
              onChange={(e) => {
                // debounce-free simple approach via URL
                const v = e.target.value;
                const params = new URLSearchParams(searchParams.toString());
                if (v) params.set("search", v);
                else params.delete("search");
                // Use a timeout for basic debounce
                clearTimeout((window as any).__searchTimer);
                (window as any).__searchTimer = setTimeout(() => {
                  router.push(`${pathname}?${params.toString()}`, { scroll: false });
                }, 350);
              }}
              className="pl-10"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="h-11 rounded-md border border-input bg-card px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <Button
            variant="outline"
            className="lg:hidden"
            onClick={() => setShowFilters(true)}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
        </div>

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="mb-4 flex flex-wrap gap-2">
            {activeBrand && (
              <Badge variant="secondary" className="gap-1">
                {brands.find((b) => b.slug === activeBrand)?.name}
                <button onClick={() => updateParam("brand", null)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {activeCategory && (
              <Badge variant="secondary" className="gap-1 capitalize">
                {categories.find((c) => c.slug === activeCategory)?.name}
                <button onClick={() => updateParam("category", null)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {search && (
              <Badge variant="secondary" className="gap-1">
                &ldquo;{search}&rdquo;
                <button onClick={() => updateParam("search", null)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Results count */}
        <p className="mb-4 text-sm text-muted-foreground">
          {loading ? "Loading..." : `${products.length} timepiece${products.length !== 1 ? "s" : ""}`}
        </p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse rounded-lg bg-secondary"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-20 text-center">
            <Search className="mb-3 h-10 w-10 text-muted-foreground" />
            <p className="font-serif text-lg">No watches found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your filters or search.
            </p>
            {hasActiveFilters && (
              <Button variant="gold" className="mt-4" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-card p-6 animate-fade-in">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="rounded-md p-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterContent />
            <Button
              variant="gold"
              className="mt-6 w-full"
              onClick={() => setShowFilters(false)}
            >
              Show {products.length} results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
