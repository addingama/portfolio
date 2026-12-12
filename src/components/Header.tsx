import Link from "next/link";
import type { Locale, ProfileContent } from "@/types/profile";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileContent;
}) {
  const { nav, theme, language } = profile.ui;

  const links = [
    { href: `/${locale}/#case-studies`, label: nav.caseStudies },
    { href: `/${locale}/#experience`, label: nav.experience },
    { href: `/${locale}/#capabilities`, label: nav.capabilities },
    { href: `/${locale}/#contact`, label: nav.contact },
  ];

  return (
    <header className="site-header no-print">
      <div className="container-shell flex items-center justify-between gap-4 py-3.5">
        <Link
          href={`/${locale}/`}
          className="font-[family-name:var(--font-source-serif)] text-lg font-semibold tracking-tight no-underline"
        >
          AGB
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
          <Link href={`/${locale}/resume/`} className="nav-link">
            {nav.resume}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} labels={language} />
          <ThemeToggle label={theme.toggle} />
        </div>
      </div>
    </header>
  );
}
