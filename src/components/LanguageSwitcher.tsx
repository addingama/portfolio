"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/types/profile";
import { isLocale } from "@/lib/i18n";

export function LanguageSwitcher({
  locale,
  labels,
}: {
  locale: Locale;
  labels: { en: string; id: string; switchTo: string };
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  function hrefFor(nextLocale: Locale) {
    const next = [...segments];
    if (next.length === 0) {
      return `/${nextLocale}/`;
    }
    if (isLocale(next[0])) {
      next[0] = nextLocale;
    } else {
      next.unshift(nextLocale);
    }
    return `/${next.join("/")}/`;
  }

  return (
    <div className="lang-switch" aria-label={labels.switchTo}>
      <Link
        href={hrefFor("en")}
        className="lang-link"
        aria-current={locale === "en" ? "true" : undefined}
        hrefLang="en"
      >
        {labels.en}
      </Link>
      <span aria-hidden="true" className="text-[var(--muted)]">
        |
      </span>
      <Link
        href={hrefFor("id")}
        className="lang-link"
        aria-current={locale === "id" ? "true" : undefined}
        hrefLang="id"
      >
        {labels.id}
      </Link>
    </div>
  );
}
