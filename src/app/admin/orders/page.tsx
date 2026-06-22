"use client";

import { useEffect, useState, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatPrice, cn } from "@/lib/utils";

interface OrderItem {
  id: string;
  name: string;
  image?: string | null;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  total: number;
  status: string;
  shippingName: string;
  shippingEmail: string;
  shippingAddress: string;
  shippingCity: string;
  shippingZip: string;
  shippingCountry: string;
  createdAt: string;
  items: OrderItem[];
  user?: { name: string | null; email: string | null };
}

const STATUS_OPTIONS = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

const STATUS_STYLES: Record<string, "success" | "warning" | "secondary" | "destructive"> = {
  PENDING: "warning",
  PAID: "secondary",
  SHIPPED: "secondary",
  DELIVERED: "success",
  CANCELLED: "destructive",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/orders");
    setOrders(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchOrders();
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold">Orders</h1>
        <p className="mt-1 text-muted-foreground">
          Manage and track customer orders ({orders.length} total)
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="h-24 animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="font-serif text-lg">No orders yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Orders will appear here when customers make purchases.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="overflow-hidden">
              {/* Header row */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b bg-secondary/40 px-5 py-4 cursor-pointer"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Order</p>
                    <p className="font-mono font-semibold">
                      #{order.id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Customer</p>
                    <p className="font-medium">
                      {order.shippingName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="font-serif text-lg font-bold">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={order.status}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium capitalize appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring",
                      order.status === "DELIVERED" && "border-emerald-300 bg-emerald-50 text-emerald-700",
                      order.status === "CANCELLED" && "border-red-300 bg-red-50 text-red-700",
                      order.status === "PAID" && "border-blue-300 bg-blue-50 text-blue-700",
                      order.status === "SHIPPED" && "border-purple-300 bg-purple-50 text-purple-700",
                      order.status === "PENDING" && "border-amber-300 bg-amber-50 text-amber-700"
                    )}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Expanded details */}
              {expanded === order.id && (
                <div className="animate-fade-in px-5 py-4">
                  <div className="mb-4 grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="font-medium mb-1">Shipping Details</p>
                      <p className="text-muted-foreground">{order.shippingName}</p>
                      <p className="text-muted-foreground">{order.shippingEmail}</p>
                      <p className="text-muted-foreground">
                        {order.shippingAddress}, {order.shippingCity},{" "}
                        {order.shippingZip}
                      </p>
                      <p className="text-muted-foreground">{order.shippingCountry}</p>
                    </div>
                  </div>

                  <p className="mb-2 text-sm font-medium">Items</p>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-md border bg-secondary/30 px-4 py-3"
                      >
                        {item.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-md border object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Qty {item.quantity} × {formatPrice(item.price)}
                          </p>
                        </div>
                        <span className="font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
