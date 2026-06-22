"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  CreditCard,
  Lock,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { items, subtotal, clearCart } = useCart();

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "United States",
  });

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
    if (session?.user) {
      setForm((f) => ({
        ...f,
        name: session.user.name || "",
        email: session.user.email || "",
      }));
    }
  }, [session, status, router]);

  if (!mounted || status === "loading") {
    return (
      <div className="container px-4 py-16">
        <div className="h-8 w-48 animate-pulse rounded bg-secondary" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mb-6 rounded-full bg-secondary p-8">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="font-serif text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Add some timepieces before checking out.
        </p>
        <Button variant="gold" className="mt-6" asChild>
          <Link href="/products">Browse Collection</Link>
        </Button>
      </div>
    );
  }

  const shipping = subtotal() > 500 ? 0 : 25;
  const tax = subtotal() * 0.08;
  const total = subtotal() + shipping + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          shipping: form,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Checkout failed.");
        setLoading(false);
        return;
      }

      clearCart();
      router.push(`/checkout/success?orderId=${data.orderId}`);
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="container px-4 py-10">
      <h1 className="mb-8 font-serif text-3xl font-bold md:text-4xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Left: forms */}
        <div className="space-y-6 lg:col-span-2">
          {/* Shipping */}
          <Card className="p-6">
            <h2 className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                1
              </span>
              Shipping Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="123 Watch Avenue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="New York"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP / Postal Code</Label>
                <Input
                  id="zip"
                  required
                  value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                  placeholder="10001"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  required
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                />
              </div>
            </div>
          </Card>

          {/* Payment (demo) */}
          <Card className="p-6">
            <h2 className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                2
              </span>
              Payment
            </h2>
            <div className="rounded-lg border border-dashed border-accent/50 bg-accent/5 p-4 text-center">
              <Lock className="mx-auto mb-2 h-5 w-5 text-accent" />
              <p className="text-sm font-medium">Demo Mode — No Real Payment</p>
              <p className="mt-1 text-xs text-muted-foreground">
                This is a demo store. Click &ldquo;Place Order&rdquo; to simulate
                a successful transaction. No card details are required.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-lg border bg-secondary/30 p-4 opacity-70">
              <CreditCard className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                <p className="text-xs text-muted-foreground">Demo card · 12/28</p>
              </div>
            </div>
          </Card>

          {error && (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}
        </div>

        {/* Right: summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-32 p-6">
            <h2 className="font-serif text-xl font-semibold">Order Summary</h2>

            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-md border object-cover"
                  />
                  <div className="flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal())}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-emerald-600">FREE</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-serif text-xl font-bold">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              className="mt-6 w-full"
              disabled={loading}
            >
              {loading ? "Processing..." : "Place Order"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </Button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure checkout
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
}
