import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SetHtmlLang } from "@/components/SetHtmlLang";
import { getProfile, isLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/types/profile";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const profile = getProfile(locale);

  return (
    <>
      <SetHtmlLang locale={locale} />
      <Header locale={locale} profile={profile} />
      <div className="flex-1">{children}</div>
      <Footer profile={profile} />
    </>
  );
}
