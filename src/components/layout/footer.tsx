import Link from "next/link";
import { Clock, Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="container px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              <span className="font-serif text-2xl font-bold">
                KR<span className="text-gold-gradient">O</span>NOS
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Curated luxury and heritage timepieces from the world&apos;s finest
              watchmakers. Authenticity guaranteed.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-full border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-semibold uppercase tracking-wider">
              Shop
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-accent">All Watches</Link></li>
              <li><Link href="/products?category=luxury" className="hover:text-accent">Luxury</Link></li>
              <li><Link href="/products?category=diver" className="hover:text-accent">Diver</Link></li>
              <li><Link href="/products?category=sport" className="hover:text-accent">Sport</Link></li>
              <li><Link href="/products?category=dress" className="hover:text-accent">Dress</Link></li>
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-semibold uppercase tracking-wider">
              Brands
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/products?brand=rolex" className="hover:text-accent">Rolex</Link></li>
              <li><Link href="/products?brand=omega" className="hover:text-accent">Omega</Link></li>
              <li><Link href="/products?brand=tag-heuer" className="hover:text-accent">TAG Heuer</Link></li>
              <li><Link href="/products?brand=casio" className="hover:text-accent">Casio</Link></li>
              <li><Link href="/products?brand=seiko" className="hover:text-accent">Seiko</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-semibold uppercase tracking-wider">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/account" className="hover:text-accent">My Account</Link></li>
              <li><a href="#" className="hover:text-accent">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent">Authenticity</a></li>
              <li><a href="#" className="hover:text-accent">Warranty</a></li>
              <li><a href="#" className="hover:text-accent">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} KRONOS. All rights reserved. A demo e-commerce platform.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
