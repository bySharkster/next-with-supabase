export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center p-8 pb-20 sm:p-20">
      <main className="w-full max-w-2xl row-start-2">
        <output
          className="mb-6 flex items-center gap-3"
          aria-live="polite"
          aria-busy="true"
        >
          <span
            aria-hidden
            className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent"
          />
          <h2 className="text-xl font-semibold">Loading todo…</h2>
          <span className="sr-only">Loading</span>
        </output>

        <div className="space-y-4 rounded-lg border border-gray-200/70 bg-white/60 p-6 shadow-sm">
          <div className="h-6 w-2/3 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
        </div>
      </main>
    </div>
  );
}
