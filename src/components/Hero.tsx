import Link from "next/link";
import type { Locale, ProfileContent } from "@/types/profile";
import { ProfilePhoto } from "@/components/ProfilePhoto";

export function Hero({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileContent;
}) {
  const { hero, contact } = profile;

  return (
    <section className="section-space fade-up">
      <div className="container-shell">
        <div className="hero-grid">
          <div>
            <div className="hero-intro">
              <ProfilePhoto alt={hero.photoAlt} size="hero" />
              <div>
                <p className="eyebrow">{hero.location}</p>
                <h1 className="display-title mt-4 text-[clamp(2.6rem,7vw,4.8rem)]">
                  {hero.name}
                </h1>
                <p className="mt-4 text-xl text-[var(--accent-fg)] sm:text-2xl">
                  {hero.role}
                </p>
              </div>
            </div>

            <p className="mt-3 max-w-2xl font-[family-name:var(--font-ibm-plex-mono)] text-sm text-[var(--muted)]">
              {hero.locationNote}
            </p>
            <p className="mt-6 max-w-2xl text-[1.08rem] leading-8 text-[var(--muted)]">
              {hero.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/#case-studies`}
                className="btn btn-primary no-underline"
              >
                {hero.ctas.caseStudies}
              </Link>
              <Link
                href={`/${locale}/#experience`}
                className="btn btn-secondary no-underline"
              >
                {hero.ctas.timeline}
              </Link>
              <a
                href={`mailto:${contact.email}`}
                className="btn btn-ghost no-underline"
              >
                {hero.ctas.email}
              </a>
              <a
                href={contact.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost no-underline"
              >
                {hero.ctas.linkedIn}
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost no-underline"
              >
                {hero.ctas.github}
              </a>
            </div>
          </div>

          <div className="highlight-rail" aria-label="Highlights">
            {hero.highlights.map((item) => (
              <div key={item.label} className="highlight-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
