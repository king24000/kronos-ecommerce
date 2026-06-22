export default function Loading() {
  return (
    <div className="container px-4 py-16">
      <div className="animate-pulse space-y-4">
        <div className="h-10 w-48 rounded-lg bg-secondary" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4 rounded-lg border bg-secondary/30 p-4">
                <div className="h-28 w-28 rounded-md bg-secondary" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 rounded bg-secondary" />
                  <div className="h-4 w-20 rounded bg-secondary" />
                  <div className="h-6 w-24 rounded bg-secondary" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-72 rounded-lg bg-secondary" />
        </div>
      </div>
    </div>
  );
}
