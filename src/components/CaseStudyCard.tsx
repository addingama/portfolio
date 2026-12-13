import Link from "next/link";
import type { CaseStudy, Locale, ProfileContent } from "@/types/profile";

function ExternalLinks({
  links,
  liveAppsLabel,
}: {
  links: NonNullable<CaseStudy["links"]>;
  liveAppsLabel: string;
}) {
  return (
    <div className="case-links">
      <span className="case-links__label">{liveAppsLabel}</span>
      <div className="case-links__row">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link"
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyCard({
  locale,
  study,
  readMore,
  liveAppsLabel,
}: {
  locale: Locale;
  study: CaseStudy;
  readMore: string;
  liveAppsLabel: string;
}) {
  return (
    <article className="case-card">
      <Link
        href={`/${locale}/projects/${study.slug}/`}
        className="case-card__body"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono-chip">{study.period}</span>
          <span className="mono-chip">{study.company}</span>
        </div>
        <h3 className="font-[family-name:var(--font-source-serif)] text-2xl leading-tight tracking-tight">
          {study.title}
        </h3>
        <p className="text-[0.98rem] leading-7 text-[var(--muted)]">
          {study.summary}
        </p>
        <span className="mt-auto font-[family-name:var(--font-ibm-plex-mono)] text-xs tracking-wide text-[var(--accent)]">
          {readMore} →
        </span>
      </Link>
      {study.links?.length ? (
        <ExternalLinks links={study.links} liveAppsLabel={liveAppsLabel} />
      ) : null}
    </article>
  );
}

export function CaseStudyList({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileContent;
}) {
  return (
    <section id="case-studies" className="section-space">
      <div className="container-shell">
        <div className="mb-8 max-w-3xl">
          <p className="eyebrow">01</p>
          <h2 className="display-title mt-3 text-3xl sm:text-4xl">
            {profile.ui.sections.caseStudies}
          </h2>
          <p className="mt-4 text-[1.05rem] leading-7 text-[var(--muted)]">
            {profile.ui.sections.caseStudiesIntro}
          </p>
        </div>
        <div className="case-grid">
          {profile.caseStudies.map((study) => (
            <CaseStudyCard
              key={study.slug}
              locale={locale}
              study={study}
              readMore={profile.ui.caseStudy.readMore}
              liveAppsLabel={profile.ui.caseStudy.liveApps}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
