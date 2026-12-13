import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { siteUrl } from "@/lib/site";
import { localePath, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
    ...caseStudies.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ];

  // Satu entri per bahasa, masing-masing dengan pasangan hreflang.
  return pages.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((lang) => ({
      url: abs(localePath(lang, path)),
      lastModified: now,
      changeFrequency,
      priority: lang === "en" ? priority : priority - 0.1,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(localePath(l, path))])) },
    })),
  );
}
