import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AccountClient } from "@/components/account/account-client";
import type { Order } from "@/lib/types";

export const metadata = { title: "My Account" };

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/account");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: { include: { brand: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  const serializedOrders = JSON.parse(JSON.stringify(orders)) as Order[];

  return (
    <AccountClient
      user={{
        name: session.user.name ?? null,
        email: session.user.email ?? null,
        role: session.user.role ?? "USER",
      }}
      orders={serializedOrders}
    />
  );
}
