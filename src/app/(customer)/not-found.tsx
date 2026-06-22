import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-6 rounded-full bg-secondary p-8">
        <Clock className="h-12 w-12 text-muted-foreground" />
      </div>
      <h1 className="font-serif text-6xl font-bold">404</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        This page doesn&apos;t exist — it&apos;s lost in time.
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="gold" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/products">Browse Watches</Link>
        </Button>
      </div>
    </div>
  );
}
