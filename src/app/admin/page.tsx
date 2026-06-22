import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  TrendingUp,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const [
    totalProducts,
    totalOrders,
    totalRevenue,
    totalUsers,
    recentOrders,
    topProducts,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.user.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { items: true, user: { select: { name: true, email: true } } },
    }),
    prisma.product.findMany({
      take: 5,
      orderBy: { reviewCount: "desc" },
      include: { brand: true },
    }),
  ]);

  const revenue = totalRevenue._sum.total || 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back. Here&apos;s what&apos;s happening with your store.
        </p>
      </div>

      {/* Stats grid */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Products",
            value: totalProducts,
            icon: Package,
            color: "text-blue-600",
            bg: "bg-blue-100",
          },
          {
            label: "Total Orders",
            value: totalOrders,
            icon: ShoppingCart,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
          },
          {
            label: "Revenue",
            value: formatPrice(revenue),
            icon: DollarSign,
            color: "text-amber-600",
            bg: "bg-amber-100",
          },
          {
            label: "Users",
            value: totalUsers,
            icon: Users,
            color: "text-purple-600",
            bg: "bg-purple-100",
          },
        ].map((stat) => (
          <Card key={stat.label} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 font-serif text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={`rounded-full p-3 ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold">Recent Orders</h2>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border bg-secondary/30 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      #{order.id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.user.name || order.user.email} ·{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      {formatPrice(order.total)}
                    </p>
                    <span
                      className={`text-xs font-medium ${
                        order.status === "PAID"
                          ? "text-emerald-600"
                          : order.status === "CANCELLED"
                          ? "text-red-600"
                          : "text-amber-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Top Products */}
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold">Top Products</h2>
            <Package className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            {topProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-lg border bg-secondary/30 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {product.brand.name} · {product.reviewCount} reviews
                  </p>
                </div>
                <span className="font-serif text-sm font-semibold">
                  {formatPrice(product.price)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
