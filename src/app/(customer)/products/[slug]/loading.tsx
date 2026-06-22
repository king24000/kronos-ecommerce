export default function Loading() {
  return (
    <div className="container px-4 py-16">
      <div className="mx-auto max-w-3xl animate-pulse">
        <div className="mb-8 flex items-center gap-4 text-sm">
          <div className="h-3 w-12 rounded bg-secondary" />
          <div className="h-3 w-3 rounded bg-secondary" />
          <div className="h-3 w-20 rounded bg-secondary" />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square rounded-xl bg-secondary" />
          <div className="space-y-4">
            <div className="h-4 w-20 rounded bg-secondary" />
            <div className="h-8 w-64 rounded bg-secondary" />
            <div className="h-6 w-48 rounded bg-secondary" />
            <div className="h-20 w-full rounded bg-secondary" />
            <div className="h-11 w-full rounded-md bg-secondary" />
          </div>
        </div>
      </div>
    </div>
  );
}
