import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import { site, siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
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
  ],
  authors: [{ name: site.owner, url: siteUrl }],
  creator: site.owner,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: "@aryadsstr",
  },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0A0F1F",
  colorScheme: "dark",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: ["D-Tech Works", "DTech"],
    url: siteUrl,
    inLanguage: "en",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-dark text-light font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-dark"
        >
          Skip to content
        </a>
        <CursorGlow />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
