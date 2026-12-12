import Link from "next/link";
import type { CaseStudy, Locale, ProfileContent } from "@/types/profile";

export function CaseStudyCard({
  locale,
  study,
  readMore,
}: {
  locale: Locale;
  study: CaseStudy;
  readMore: string;
}) {
  return (
    <Link
      href={`/${locale}/projects/${study.slug}/`}
      className="case-card"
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
