import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import { site, siteUrl } from "@/lib/site";
import { isLocale, languageAlternates, localePath, locales, ogLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  if (!isLocale(params.lang)) return {};
  const lang = params.lang;
  const t = getDict(lang).meta;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.title, template: `%s — ${site.name}` },
    description: t.description,
    keywords: [
      "Arya Disastra",
      "D-Tech",
      "Fullstack Developer Indonesia",
      "System Analyst Indonesia",
      "DevOps Engineer",
      "Software Engineer Bandung",
      "Laravel Developer",
      "Flutter Developer",
      "Go Developer",
      "Next.js Developer",
      "D-Warunk",
      "D-Kantor",
      "D-Toko",
      ...(lang === "id" ? ["Jasa pembuatan aplikasi Bandung", "Developer aplikasi Bandung"] : []),
    ],
    authors: [{ name: site.owner, url: siteUrl }],
    creator: site.owner,
    publisher: site.name,
    alternates: { canonical: localePath(lang, "/"), languages: languageAlternates("/") },
    openGraph: {
      title: t.title,
      description: t.description,
      url: localePath(lang, "/"),
      siteName: site.name,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
      creator: "@aryadsstr",
    },
    icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0F1F",
  colorScheme: "dark",
};

function jsonLd(lang: Locale) {
  const t = getDict(lang).meta;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      alternateName: ["D-Tech Works", "DTech"],
      url: siteUrl,
      inLanguage: ["en", "id"],
      description: t.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.owner,
      url: siteUrl,
      jobTitle: site.roles.join(", "),
      worksFor: { "@type": "Organization", name: site.name, url: siteUrl },
      sameAs: site.socials.map((s) => s.href),
      image: `${siteUrl}/icon.png`,
      nationality: "Indonesia",
      knowsLanguage: ["id", "en"],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      slogan: site.tagline,
      sameAs: site.socials.map((s) => s.href),
      founder: { "@type": "Person", name: site.owner, url: siteUrl },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bandung",
        addressRegion: "West Java",
        addressCountry: "ID",
      },
    },
  ];
}

export default function RootLayout({ children, params }: { children: React.ReactNode } & Props) {
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;
  const t = getDict(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${display.variable}`}>
      <body className="bg-dark text-light font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-dark"
        >
          {t.nav.skip}
        </a>
        <CursorGlow />
        <Navbar lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
