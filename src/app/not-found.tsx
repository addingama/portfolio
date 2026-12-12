import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-[60vh] flex-col items-start justify-center gap-4 py-16">
      <p className="eyebrow">404</p>
      <h1 className="display-title text-4xl">Page not found</h1>
      <p className="max-w-xl text-[var(--muted)]">
        The page you requested is unavailable. Return to the portfolio home.
      </p>
      <Link href="/en/" className="btn btn-primary no-underline">
        Go to /en/
      </Link>
    </main>
  );
}
