export default function Loading() {
  return (
    <div className="container px-4 py-16">
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-64 rounded-lg bg-secondary" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-square rounded-lg bg-secondary" />
              <div className="h-4 w-24 rounded bg-secondary" />
              <div className="h-4 w-16 rounded bg-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
