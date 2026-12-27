/** The languages of the marketing site. English has no prefix; the others live at /es, /pt-br, /fr and /de. */
export interface SiteLanguage {
  /** Also the name of the file in ./locales. */
  code: string;
  prefix: string;
  label: string;
  /** A valid language tag, for `<html lang>`, hreflang and the app's `?lang=`. */
  tag: string;
  ogLocale: string;
}

export const ENGLISH: SiteLanguage = { code: "en", prefix: "", label: "English", tag: "en", ogLocale: "en_US" };

export const TRANSLATIONS: SiteLanguage[] = [
  { code: "es", prefix: "/es", label: "Español", tag: "es", ogLocale: "es_ES" },
  { code: "pt-br", prefix: "/pt-br", label: "Português", tag: "pt-BR", ogLocale: "pt_BR" },
  { code: "fr", prefix: "/fr", label: "Français", tag: "fr", ogLocale: "fr_FR" },
  { code: "de", prefix: "/de", label: "Deutsch", tag: "de", ogLocale: "de_DE" },
];

export const SITE_LANGUAGES: SiteLanguage[] = [ENGLISH, ...TRANSLATIONS];

/** The landing pages. Everything else (blog, tools, comparisons, docs, legal) exists in English only. */
export const TRANSLATED_PATHS = [
  "/",
  "/lora",
  "/market-intelligence",
  "/pricing",
  "/solution",
  "/for-ecommerce",
  "/for-saas",
  "/for-agencies",
  "/for-media-buyers",
  "/for-marketing-teams",
  "/for-local-businesses",
  "/ai-marketing-lead",
  "/ai-seo-geo-strategist",
  "/ai-email-marketer",
  "/ai-ads-manager",
  "/free-meta-ads-audit",
  "/about",
  "/contact",
];

const APP_SIGN_PAGE = /^https:\/\/app\.loraloop\.com\/sign(up|in)\b/;

/** Takes a site path without a language prefix; a query or #anchor is fine. */
export const isTranslatedPath = (path: string) => TRANSLATED_PATHS.includes(path.replace(/[?#].*$/, "").replace(/(.)\/$/, "$1"));

export const languageOf = (pathname: string) =>
  TRANSLATIONS.find(({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ?? ENGLISH;

export const withoutLanguage = (pathname: string) => pathname.slice(languageOf(pathname).prefix.length) || "/";

/** "/pricing" in German is "/de/pricing"; the home page is "/de". */
export const localPath = (path: string, { prefix }: SiteLanguage) => prefix + (prefix && /^\/($|[?#])/.test(path) ? path.slice(1) : path);

/** Where a link on a page in `language` goes: the translated page when there is one, and the app in the same language. */
export function localHref(href: string, language: SiteLanguage): string {
  if (language === ENGLISH) return href;
  if (APP_SIGN_PAGE.test(href)) {
    const url = new URL(href);
    url.searchParams.set("lang", language.tag);
    return url.href;
  }
  return href.startsWith("/") && !href.startsWith("//") && isTranslatedPath(href) ? localPath(href, language) : href;
}
