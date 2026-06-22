"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface Brand {
  id: string;
  name: string;
  slug: string;
  country?: string | null;
  description?: string | null;
}

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; mode: "create" | "edit"; brand?: Brand }>({
    open: false,
    mode: "create",
  });
  const [form, setForm] = useState({ name: "", slug: "", country: "", description: "" });

  const fetchBrands = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/brands");
    setBrands(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchBrands(); }, [fetchBrands]);

  const openCreate = () => {
    setForm({ name: "", slug: "", country: "", description: "" });
    setModal({ open: true, mode: "create" });
  };

  const openEdit = (b: Brand) => {
    setForm({ name: b.name, slug: b.slug, country: b.country || "", description: b.description || "" });
    setModal({ open: true, mode: "edit", brand: b });
  };

  const handleSave = async () => {
    if (!form.name || !form.slug) return alert("Name and slug are required");

    if (modal.mode === "create") {
      await fetch("/api/admin/brands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`/api/admin/brands/${modal.brand!.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setModal({ open: false, mode: "create" });
    fetchBrands();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This will also delete all its products.`)) return;
    await fetch(`/api/admin/brands/${id}`, { method: "DELETE" });
    fetchBrands();
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold">Brands</h1>
          <p className="mt-1 text-muted-foreground">Manage watch brands</p>
        </div>
        <Button variant="gold" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Brand
        </Button>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="h-32 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Card key={brand.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold">{brand.name}</h3>
                  <p className="text-xs font-mono text-muted-foreground">{brand.slug}</p>
                  {brand.country && (
                    <p className="mt-1 text-sm text-muted-foreground">📍 {brand.country}</p>
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(brand)}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-accent"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(brand.id, brand.name)}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {brand.description && (
                <p className="mt-3 line-clamp-2 text-xs text-muted-foreground">
                  {brand.description}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setModal({ open: false, mode: "create" })} />
          <div className="relative w-full max-w-md rounded-xl bg-card p-6 shadow-2xl animate-scale-in">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold">
                {modal.mode === "create" ? "Add Brand" : "Edit Brand"}
              </h2>
              <button onClick={() => setModal({ open: false, mode: "create" })} className="rounded-md p-1.5 hover:bg-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rolex" />
              </div>
              <div className="space-y-1.5">
                <Label>Slug</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="rolex" />
              </div>
              <div className="space-y-1.5">
                <Label>Country</Label>
                <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Switzerland" />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="flex min-h-[60px] w-full rounded-md border border-input bg-card px-4 py-3 text-sm"
                  placeholder="Brand description..."
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="gold" className="flex-1" onClick={handleSave}>
                  {modal.mode === "create" ? "Create Brand" : "Save Changes"}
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
