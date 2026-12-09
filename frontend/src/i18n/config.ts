export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Path publik untuk bahasa tertentu. Bahasa Inggris tanpa awalan ("/", "/#contact", "/projects/x"),
 * Bahasa Indonesia di bawah "/id" ("/id", "/id#contact", "/id/projects/x").
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Buang awalan bahasa dari path browser: "/id/projects/x" → "/projects/x". */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(en|id)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

export const ogLocale: Record<Locale, string> = { en: "en_US", id: "id_ID" };

/** Peta hreflang untuk metadata `alternates.languages`. */
export function languageAlternates(path: string) {
  return { en: localePath("en", path), id: localePath("id", path), "x-default": localePath("en", path) };
}
