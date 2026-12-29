// Next.js shows this by itself while page.tsx waits for the API.
export default function Loading() {
  return (
    <div role="status">
      <h1 className="text-3xl font-semibold tracking-tight">My clients</h1>
      <p className="mt-1 mb-5 text-muted">
        Getting your clients… The first visit can take a few seconds.
      </p>
      <div
        aria-hidden
        className="divide-y divide-line rounded-lg border border-line bg-card motion-safe:animate-pulse"
      >
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="space-y-2.5 px-5 py-5">
            <div className="h-4 w-40 rounded bg-line" />
            <div className="h-3 w-56 rounded bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}
