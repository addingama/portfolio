import type { Locale, ProfileContent } from "@/types/profile";
import { profileEn } from "@/data/profile.en";
import { profileId } from "@/data/profile.id";

export const locales: Locale[] = ["en", "id"];
export const defaultLocale: Locale = "en";

const profiles: Record<Locale, ProfileContent> = {
  en: profileEn,
  id: profileId,
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getProfile(locale: Locale): ProfileContent {
  return profiles[locale];
}

export function getBasePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH ?? "";
}

export function withBasePath(path: string): string {
  const base = getBasePath();
  if (!path.startsWith("/")) {
    return `${base}/${path}`;
  }
  return `${base}${path}`;
}

export function localizedPath(locale: Locale, path = ""): string {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  return normalized ? `/${locale}/${normalized}/` : `/${locale}/`;
}

export function swapLocalePath(pathname: string, nextLocale: Locale): string {
  const base = getBasePath();
  const withoutBase =
    base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const segments = withoutBase.split("/").filter(Boolean);

  if (segments.length === 0) {
    return withBasePath(`/${nextLocale}/`);
  }

  if (isLocale(segments[0])) {
    segments[0] = nextLocale;
  } else {
    segments.unshift(nextLocale);
  }

  return withBasePath(`/${segments.join("/")}/`);
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://addingama.github.io/portfolio"
  );
}
