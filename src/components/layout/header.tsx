"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, Search, User, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { MainNav } from "@/components/layout/main-nav";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useSession } from "next-auth/react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openCart = useCart((s) => s.openCart);
  const { data: session } = useSession();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? "glass border-b shadow-sm" : "bg-background"
        }`}
      >
        {/* Announcement bar */}
        <div className="bg-primary text-primary-foreground">
          <div className="container flex h-9 items-center justify-center px-4 text-center text-xs font-medium tracking-wide">
            <span>✦ Free worldwide shipping on orders over $500 ✦</span>
          </div>
        </div>

        <div className="container flex h-16 items-center justify-between gap-4 px-4">
          {/* Mobile menu button */}
          <button
            className="rounded-md p-2 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight">
              KR<span className="text-gold-gradient">O</span>NOS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="flex-1 justify-center">
            <MainNav />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Link
              href="/products"
              className="rounded-md p-2.5 text-foreground/80 transition-colors hover:bg-secondary hover:text-accent"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>

            <Link
              href={session ? "/account" : "/login"}
              className="rounded-md p-2.5 text-foreground/80 transition-colors hover:bg-secondary hover:text-accent"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              onClick={openCart}
              className="relative rounded-md p-2.5 text-foreground/80 transition-colors hover:bg-secondary hover:text-accent"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {mounted && totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 max-w-[80vw] animate-slide-in-right bg-card p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-serif text-xl font-bold">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="rounded-md p-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Collection" },
                { href: "/products?category=luxury", label: "Luxury" },
                { href: "/products?category=diver", label: "Diver" },
                { href: "/products?category=sport", label: "Sport" },
                { href: "/products?category=dress", label: "Dress" },
                { href: "/products?category=smart", label: "Smart" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 border-t pt-6">
              {session ? (
                <Button variant="gold" className="w-full" asChild>
                  <Link href="/account" onClick={() => setMobileOpen(false)}>
                    My Account
                  </Link>
                </Button>
              ) : (
                <div className="grid gap-2">
                  <Button variant="gold" asChild>
                    <Link href="/login" onClick={() => setMobileOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/register" onClick={() => setMobileOpen(false)}>
                      Create Account
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <CartDrawer />
    </>
  );
}
