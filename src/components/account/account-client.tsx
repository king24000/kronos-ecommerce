"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import {
  User,
  Mail,
  Package,
  LogOut,
  Shield,
  Clock,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/lib/types";

interface Props {
  user: { name: string | null; email: string | null; role: string };
  orders: Order[];
}

const STATUS_STYLES: Record<string, "success" | "warning" | "secondary" | "destructive"> = {
  PENDING: "warning",
  PAID: "secondary",
  SHIPPED: "secondary",
  DELIVERED: "success",
  CANCELLED: "destructive",
};

export function AccountClient({ user, orders }: Props) {
  const totalSpent = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="container px-4 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold md:text-4xl">
          Hello, {user.name || "there"} 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your profile and view your orders.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15">
                <User className="h-9 w-9 text-accent" />
              </div>
              <h2 className="mt-3 font-serif text-lg font-semibold">
                {user.name || "User"}
              </h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              {user.role === "ADMIN" && (
                <Badge variant="gold" className="mt-2 gap-1">
                  <Shield className="h-3 w-3" /> Administrator
                </Badge>
              )}
            </div>

            <Separator className="my-6" />

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Package className="h-4 w-4" />
                <span>{orders.length} orders</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Total spent: {formatPrice(totalSpent)}</span>
              </div>
            </div>

            <Separator className="my-6" />

            {user.role === "ADMIN" && (
              <Button variant="outline" className="w-full" asChild>
                <Link href="/admin">
                  <Shield className="h-4 w-4" /> Admin Dashboard
                </Link>
              </Button>
            )}

            <Button
              variant="ghost"
              className="mt-2 w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </Card>
        </div>

        {/* Orders */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold">Order History</h2>
            <Button variant="gold" size="sm" asChild>
              <Link href="/products">
                <ShoppingBag className="h-4 w-4" /> Shop More
              </Link>
            </Button>
          </div>

          {orders.length === 0 ? (
            <Card className="flex flex-col items-center justify-center p-12 text-center">
              <div className="mb-4 rounded-full bg-secondary p-6">
                <Package className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-lg font-semibold">No orders yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                When you place an order, it will appear here.
              </p>
              <Button variant="gold" className="mt-4" asChild>
                <Link href="/products">Browse Collection</Link>
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-secondary/40 px-5 py-3">
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Order ID</p>
                        <p className="font-mono text-xs font-medium">
                          #{order.id.slice(-8).toUpperCase()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-medium">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="font-semibold">{formatPrice(order.total)}</p>
                      </div>
                    </div>
                    <Badge variant={STATUS_STYLES[order.status] || "secondary"}>
                      {order.status}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-3">
                      {order.items.map((item) => (
                        <li key={item.id} className="flex items-center gap-3">
                          {item.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-14 w-14 rounded-md border object-cover"
                            />
                          )}
                          <div className="flex-1">
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Qty {item.quantity} × {formatPrice(item.price)}
                            </p>
                          </div>
                          <span className="text-sm font-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
