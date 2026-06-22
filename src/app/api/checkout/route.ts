import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in to place an order" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { items, shipping } = body as {
      items: {
        id: string;
        name: string;
        image: string;
        price: number;
        quantity: number;
      }[];
      shipping: {
        name: string;
        email: string;
        address: string;
        city: string;
        zip: string;
        country: string;
      };
    };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    if (!shipping.name || !shipping.email || !shipping.address) {
      return NextResponse.json(
        { error: "Please fill in all shipping fields" },
        { status: 400 }
      );
    }

    // Calculate total server-side (never trust client prices)
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    // Create the order with nested items
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        total,
        status: "PAID", // demo: instantly mark as paid
        shippingName: shipping.name,
        shippingEmail: shipping.email,
        shippingAddress: shipping.address,
        shippingCity: shipping.city,
        shippingZip: shipping.zip,
        shippingCountry: shipping.country,
        items: {
          create: items.map((i) => ({
            productId: i.id,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ orderId: order.id, success: true });
  } catch (e) {
    console.error("Checkout error:", e);
    return NextResponse.json(
      { error: "Failed to place order. Please try again." },
      { status: 500 }
    );
  }
}
