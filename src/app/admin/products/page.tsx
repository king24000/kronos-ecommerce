"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Eye,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatPrice, cn } from "@/lib/utils";
import type { Brand, Category } from "@/lib/types";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAt?: number | null;
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  brand: { name: string; slug: string };
  category: { name: string; slug: string };
  images: string;
}

const PAGE_SIZE = 10;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Modal state
  const [modal, setModal] = useState<{
    open: boolean;
    mode: "create" | "edit";
    product?: Product;
  }>({ open: false, mode: "create" });

  // Form state
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    compareAt: "",
    images: "",
    specs: "",
    stock: "10",
    rating: "4.5",
    featured: false,
    brandId: "",
    categoryId: "",
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  }, []);

  const fetchRefs = useCallback(async () => {
    const res = await fetch("/api/admin/references");
    const data = await res.json();
    setBrands(data.brands);
    setCategories(data.categories);
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchRefs();
  }, [fetchProducts, fetchRefs]);

  // Filter & paginate
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.name.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openCreate = () => {
    setForm({
      name: "", slug: "", description: "", price: "", compareAt: "", images: "[]",
      specs: "", stock: "10", rating: "4.5", featured: false, brandId: "", categoryId: "",
    });
    setModal({ open: true, mode: "create" });
  };

  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      slug: p.slug,
      description: "",
      price: String(p.price),
      compareAt: p.compareAt ? String(p.compareAt) : "",
      images: p.images,
      specs: "",
      stock: String(p.stock),
      rating: String(p.rating),
      featured: p.featured,
      brandId: p.brand.slug,
      categoryId: p.category.slug,
    });
    setModal({ open: true, mode: "edit", product: p });
  };

  const handleSave = async () => {
    const brand = brands.find((b) => b.slug === form.brandId);
    const category = categories.find((c) => c.slug === form.categoryId);
    if (!brand || !category) return alert("Select brand and category");

    const payload = {
      ...form,
      brandId: brand.id,
      categoryId: category.id,
    };

    if (modal.mode === "create") {
      await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch(`/api/admin/products/${modal.product!.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setModal({ open: false, mode: "create" });
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const updateField = (key: string, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold">Products</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your watch inventory
          </p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Product
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/40 text-left">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Brand</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium text-right">Price</th>
                <th className="px-4 py-3 font-medium text-right">Stock</th>
                <th className="px-4 py-3 font-medium text-center">Featured</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b">
                    <td colSpan={7} className="px-4 py-6 text-center">
                      <div className="h-4 w-32 animate-pulse rounded bg-secondary mx-auto" />
                    </td>
                  </tr>
                ))
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    No products found
                  </td>
                </tr>
              ) : (
                paginated.map((p) => (
                  <tr key={p.id} className="border-b hover:bg-secondary/20 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{p.slug}</p>
                    </td>
                    <td className="px-4 py-3">{p.brand.name}</td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">{p.category.name}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={cn(p.stock < 5 && "text-destructive font-medium")}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {p.featured && <Star className="h-4 w-4 fill-accent text-accent mx-auto" />}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/products/${p.slug}`}
                          className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-accent"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => openEdit(p)}
                          className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-accent"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t px-4 py-3">
            <p className="text-sm text-muted-foreground">
              {filtered.length} products · Page {page} of {totalPages}
            </p>
            <div className="flex gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* ===== MODAL ===== */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setModal({ open: false, mode: "create" })} />
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-card p-6 shadow-2xl animate-scale-in">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold">
                {modal.mode === "create" ? "Add Product" : "Edit Product"}
              </h2>
              <button onClick={() => setModal({ open: false, mode: "create" })} className="rounded-md p-1.5 hover:bg-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <Label>Name</Label>
                  <Input value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Submariner Date" />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label>Slug</Label>
                  <Input value={form.slug} onChange={(e) => updateField("slug", e.target.value)} placeholder="rolex-submariner-date" />
                </div>
                <div className="space-y-1.5">
                  <Label>Price ($)</Label>
                  <Input type="number" value={form.price} onChange={(e) => updateField("price", e.target.value)} placeholder="9500" />
                </div>
                <div className="space-y-1.5">
                  <Label>Compare At ($)</Label>
                  <Input type="number" value={form.compareAt} onChange={(e) => updateField("compareAt", e.target.value)} placeholder="10200" />
                </div>
                <div className="space-y-1.5">
                  <Label>Stock</Label>
                  <Input type="number" value={form.stock} onChange={(e) => updateField("stock", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Rating</Label>
                  <Input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => updateField("rating", e.target.value)} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Brand</Label>
                <select
                  value={form.brandId}
                  onChange={(e) => updateField("brandId", e.target.value)}
                  className="flex h-11 w-full rounded-md border border-input bg-card px-4 text-sm"
                >
                  <option value="">Select brand...</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.slug}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={form.categoryId}
                  onChange={(e) => updateField("categoryId", e.target.value)}
                  className="flex h-11 w-full rounded-md border border-input bg-card px-4 text-sm"
                >
                  <option value="">Select category...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label>Images (JSON array of URLs)</Label>
                <textarea
                  value={form.images}
                  onChange={(e) => updateField("images", e.target.value)}
                  rows={2}
                  className="flex min-h-[60px] w-full rounded-md border border-input bg-card px-4 py-3 text-xs font-mono"
                  placeholder='["https://..."]'
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => updateField("featured", e.target.checked)}
                  className="rounded border-input"
                />
                Featured product
              </label>

              <div className="flex gap-3 pt-2">
                <Button variant="gold" className="flex-1" onClick={handleSave}>
                  {modal.mode === "create" ? "Create Product" : "Save Changes"}
                </Button>
                <Button variant="outline" onClick={() => setModal({ open: false, mode: "create" })}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
