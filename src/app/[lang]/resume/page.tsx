import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import {
  getProfile,
  isLocale,
  locales,
} from "@/lib/i18n";
import type { Locale } from "@/types/profile";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/resume">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }

  const profile = getProfile(lang);

  return {
    title: `${profile.ui.resume.title} — ${profile.hero.name}`,
    description: profile.meta.description,
    alternates: {
      // Relative to metadataBase (already includes /portfolio on GitHub Pages).
      canonical: `/${lang}/resume/`,
    },
  };
}

export default async function ResumePage({
  params,
}: PageProps<"/[lang]/resume">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const profile = getProfile(locale);

  return (
    <main className="section-space">
      <div className="container-shell max-w-4xl">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/${locale}/`}
            className="font-[family-name:var(--font-ibm-plex-mono)] text-xs tracking-wide text-[var(--accent)] no-underline"
          >
            ← {profile.ui.resume.back}
          </Link>
          <PrintButton label={profile.ui.resume.print} />
        </div>

        <header className="border-b border-[var(--border)] pb-6">
          <div className="resume-header">
            <ProfilePhoto alt={profile.hero.photoAlt} size="resume" />
            <div>
              <h1 className="display-title text-4xl">{profile.hero.name}</h1>
              <p className="mt-2 text-lg text-[var(--accent-fg)]">
                {profile.hero.role}
              </p>
              <p className="mt-2 font-[family-name:var(--font-ibm-plex-mono)] text-sm text-[var(--muted)]">
                {profile.hero.location} · {profile.contact.email} ·{" "}
                {profile.contact.linkedInLabel} · {profile.contact.githubLabel}
              </p>
            </div>
          </div>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            {profile.hero.summary}
          </p>
        </header>

        <section className="mt-8">
          <h2 className="display-title text-2xl">
            {profile.ui.sections.timeline}
          </h2>
          <div className="mt-5 space-y-5">
            {profile.timeline.map((item) => (
              <div key={item.id}>
                <p className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
                  {item.period} · {item.location}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-source-serif)] text-xl">
                  {item.company}
                </h3>
                <p className="text-sm text-[var(--muted)]">{item.title}</p>
                <p className="mt-2 leading-7">{item.summary}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--muted)]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="display-title text-2xl">
            {profile.ui.sections.capabilities}
          </h2>
          <div className="mt-4 space-y-4">
            {profile.skills.map((group) => (
              <div key={group.category}>
                <h3 className="font-semibold">{group.category}</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="display-title text-2xl">
              {profile.ui.sections.education}
            </h2>
            <div className="mt-4 space-y-3">
              {profile.education.map((item) => (
                <div key={item.degree}>
                  <p className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
                    {item.period}
                  </p>
                  <p className="font-semibold">{item.degree}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {item.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="display-title text-2xl">
              {profile.ui.sections.languages}
            </h2>
            <div className="mt-4 space-y-2">
              {profile.languages.map((item) => (
                <p key={item.name} className="text-sm">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-[var(--muted)]"> — {item.level}</span>
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
