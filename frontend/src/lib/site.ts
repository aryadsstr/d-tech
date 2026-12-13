import { localePath, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://d-tech.works").replace(/\/$/, "");

export const site = {
  name: "D-Tech",
  owner: "Arya Disastra",
  tagline: "Future In Our Hands",
  title: "D-Tech — Arya Disastra, Fullstack Developer & DevOps Engineer",
  description:
    "D-Tech is the digital studio of Arya Disastra — system analyst, fullstack developer and DevOps engineer from Bandung, building scalable web, mobile and cloud products end-to-end.",
  roles: ["System Analyst", "Fullstack Developer", "DevOps Engineer"],
  location: "Bandung, West Java, Indonesia",
  socials: [
    { label: "GitHub", href: "https://github.com/aryadsstr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aryadsstr" },
    { label: "Instagram", href: "https://instagram.com/ardsstr_" },
  ],
};

export function navItems(lang: Locale) {
  const t = getDict(lang).nav;
  return [
    { name: t.products, href: localePath(lang, "/#products") },
    { name: t.services, href: localePath(lang, "/#services") },
    { name: t.work, href: localePath(lang, "/projects") },
    { name: t.about, href: localePath(lang, "/#about") },
    { name: t.contact, href: localePath(lang, "/#contact") },
  ];
}
