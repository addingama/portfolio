import { getBasePath } from "@/lib/i18n";

export default function RootPage() {
  const href = `${getBasePath()}/en/`;

  return (
    <main className="container-shell flex min-h-[70vh] flex-col items-start justify-center gap-4 py-16">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(href)});`,
        }}
      />
      <p className="eyebrow">Addin Gama Bertaqwa</p>
      <h1 className="display-title text-4xl">Redirecting…</h1>
      <p className="max-w-xl text-[var(--muted)]">
        Taking you to the English portfolio. If nothing happens, continue
        manually.
      </p>
      <a href={href} className="btn btn-primary no-underline">
        Continue to /en/
      </a>
    </main>
  );
}
