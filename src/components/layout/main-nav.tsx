"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Collection" },
  { href: "/products?category=luxury", label: "Luxury" },
  { href: "/products?category=diver", label: "Diver" },
  { href: "/products?category=sport", label: "Sport" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-1 md:flex">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith("/products");
        return (
          <Link
            key={link.label}
            href={link.href}
            className={cn(
              "relative px-4 py-2 text-sm font-medium tracking-wide transition-colors hover:text-accent",
              isActive && link.href === "/products" ? "text-accent" : "text-foreground/80"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
