"use client"; // Next.js needs this: the button works in the browser

// Next.js shows this by itself when page.tsx fails, for example when the API
// is down. The real error is in the server logs, not on the screen.
export default function ClientsError({ retry }: { retry: () => void }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-line bg-card px-6 py-14 text-center"
    >
      <h1 className="text-xl font-semibold">We can’t show your clients now</h1>
      <p className="mt-1 text-muted">
        The server doesn’t answer. Wait a moment, then try again.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-5 cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Try again
      </button>
    </div>
  );
}
