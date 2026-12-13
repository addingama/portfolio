import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProfile,
  getSiteUrl,
  isLocale,
  locales,
} from "@/lib/i18n";
import type { Locale } from "@/types/profile";
import { profileEn } from "@/data/profile.en";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    profileEn.caseStudies.map((study) => ({
      lang,
      slug: study.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) {
    return {};
  }

  const profile = getProfile(lang);
  const study = profile.caseStudies.find((item) => item.slug === slug);
  if (!study) {
    return {};
  }

  // Relative to metadataBase (already includes /portfolio on GitHub Pages).
  const path = `/${lang}/projects/${slug}/`;

  return {
    title: `${study.title} — ${study.company}`,
    description: study.summary,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/projects/${slug}/`,
        id: `/id/projects/${slug}/`,
      },
    },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: `${getSiteUrl()}/${lang}/projects/${slug}/`,
      type: "article",
      siteName: profile.meta.siteName,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const profile = getProfile(locale);
  const study = profile.caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const labels = profile.ui.caseStudy;

  return (
    <main className="section-space">
      <article className="container-shell max-w-4xl">
        <Link
          href={`/${locale}/#case-studies`}
          className="no-print font-[family-name:var(--font-ibm-plex-mono)] text-xs tracking-wide text-[var(--accent)] no-underline"
        >
          ← {labels.back}
        </Link>

        <header className="mt-6 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap gap-2">
            <span className="mono-chip">{study.period}</span>
            <span className="mono-chip">{study.company}</span>
          </div>
          <h1 className="display-title mt-5 text-[clamp(2.2rem,5vw,3.6rem)]">
            {study.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            {study.summary}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="display-title text-2xl">{labels.overviewRole}</h2>
          <p className="mt-4 leading-8 text-[var(--muted)]">{study.overview}</p>
          <p className="mt-4 leading-8">{study.role}</p>
        </section>

        <section className="mt-10">
          <h2 className="display-title text-2xl">{labels.challenges}</h2>
          <div className="mt-5 space-y-4">
            {study.challenges.map((challenge) => (
              <div
                key={challenge.title}
                className="soft-panel p-5"
              >
                <h3 className="font-[family-name:var(--font-source-serif)] text-xl tracking-tight">
                  {challenge.title}
                </h3>
                <p className="mt-2 leading-7 text-[var(--muted)]">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="display-title text-2xl">{labels.architecture}</h2>
          <ul className="mt-5 space-y-3 text-[var(--muted)]">
            {study.architecture.map((item) => (
              <li key={item} className="flex gap-3 leading-7">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="display-title text-2xl">{labels.techStack}</h2>
          <div className="tag-cloud mt-5">
            {study.techStack.map((item) => (
              <span key={item} className="mono-chip">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="display-title text-2xl">{labels.outcomes}</h2>
          <ul className="mt-5 space-y-3 text-[var(--muted)]">
            {study.outcomes.map((item) => (
              <li key={item} className="flex gap-3 leading-7">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {study.links?.length ? (
          <section className="mt-10">
            <h2 className="display-title text-2xl">{labels.relatedLinks}</h2>
            <div className="case-links case-links--detail mt-5">
              <span className="case-links__label">{labels.liveApps}</span>
              <div className="case-links__row">
                {study.links.map((link) => (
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
          </section>
        ) : null}
      </article>
    </main>
  );
}
