import type { Locale } from "@/i18n/locale";

/** Canonical path segment for the who-is bio page (no locale prefix). */
export const WHO_IS_PATH = "/who-is-mohammed-al-adeeb/";

export type SitePage = "home" | "whoIs";

/** Canonical origin for SEO (no trailing slash). Set `VITE_SITE_URL` in production. */
export function getSiteOrigin(): string {
  const raw = import.meta.env.VITE_SITE_URL?.trim();
  if (raw) return raw.replace(/\/+$/, "");
  if (typeof window !== "undefined")
    return window.location.origin.replace(/\/+$/, "");
  return "";
}

export function homePath(locale: Locale): string {
  return locale === "en" ? "/" : "/ar/";
}

export function whoIsPath(locale: Locale): string {
  return locale === "en" ? WHO_IS_PATH : `/ar${WHO_IS_PATH}`;
}

export function pagePath(locale: Locale, page: SitePage): string {
  return page === "whoIs" ? whoIsPath(locale) : homePath(locale);
}

export function canonicalUrl(
  locale: Locale,
  page: SitePage = "home",
): string {
  const origin = getSiteOrigin();
  const path = pagePath(locale, page);
  if (!origin) return path;
  return `${origin}${path}`;
}

export function ogImageUrl(): string {
  const origin = getSiteOrigin();
  if (!origin) return "/profile.png";
  return `${origin}/profile.png`;
}

export function isWhoIsPathname(pathname: string): boolean {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (
    normalized === WHO_IS_PATH || normalized === `/ar${WHO_IS_PATH}`
  );
}

export function sitePageFromPathname(pathname: string): SitePage {
  return isWhoIsPathname(pathname) ? "whoIs" : "home";
}
