"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle, Package, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [orderNum, setOrderNum] = useState("");

  useEffect(() => {
    if (orderId) {
      setOrderNum(orderId.slice(-8).toUpperCase());
    }
  }, [orderId]);

  return (
    <div className="container flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg p-8 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle className="h-12 w-12 text-emerald-600" />
        </div>

        <h1 className="font-serif text-3xl font-bold">Order Confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for your purchase. Your timepieces are on their way.
        </p>

        <div className="my-6 rounded-lg border bg-secondary/40 p-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Order Number
          </p>
          <p className="mt-1 font-mono text-lg font-bold">#{orderNum || "--------"}</p>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          A confirmation email has been sent to your inbox.
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Button variant="gold" asChild>
            <Link href="/account">
              View Orders <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">
              <Home className="h-4 w-4" /> Back Home
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="container px-4 py-16">
          <div className="h-8 w-48 animate-pulse rounded bg-secondary" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
