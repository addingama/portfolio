import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyList } from "@/components/CaseStudyCard";
import { Contact } from "@/components/Contact";
import { EducationLanguages } from "@/components/EducationLanguages";
import { Hero } from "@/components/Hero";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { Timeline } from "@/components/Timeline";
import {
  getProfile,
  getSiteUrl,
  isLocale,
  locales,
} from "@/lib/i18n";
import type { Locale } from "@/types/profile";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }

  const profile = getProfile(lang);
  // Relative to metadataBase (already includes /portfolio on GitHub Pages).
  const path = `/${lang}/`;

  return {
    title: {
      absolute: profile.meta.title,
    },
    description: profile.meta.description,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/",
        id: "/id/",
      },
    },
    openGraph: {
      title: profile.meta.title,
      description: profile.meta.description,
      url: `${getSiteUrl()}/${lang}/`,
      locale: lang === "id" ? "id_ID" : "en_US",
      siteName: profile.meta.siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: profile.meta.title,
      description: profile.meta.description,
    },
  };
}

export default async function LocaleHomePage({
  params,
}: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const profile = getProfile(locale);

  return (
    <main>
      <Hero locale={locale} profile={profile} />
      <CaseStudyList locale={locale} profile={profile} />
      <Timeline locale={locale} profile={profile} />
      <SkillsMatrix profile={profile} />
      <EducationLanguages profile={profile} />
      <Contact locale={locale} profile={profile} />
    </main>
  );
}
