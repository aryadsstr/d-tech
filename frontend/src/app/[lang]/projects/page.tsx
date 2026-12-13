import type { Metadata } from "next";
import ProductsSection from "@/components/ProductsSection";
import WorkSection from "@/components/WorkSection";
import Reveal from "@/components/Reveal";
import { caseStudies, clientWork, localizeProject } from "@/data/projects";
import { site, siteUrl } from "@/lib/site";
import { languageAlternates, localePath, ogLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

type Props = { params: { lang: Locale } };

/** /projects — semua produk (studi kasus) + proyek klien dalam satu URL, agar bisa jadi sitelink Google. */
export function generateMetadata({ params }: Props): Metadata {
  const t = getDict(params.lang).projects;
  return {
    title: t.title,
    description: t.desc,
    alternates: { canonical: localePath(params.lang, "/projects"), languages: languageAlternates("/projects") },
    openGraph: {
      title: `${t.title} — ${site.name}`,
      description: t.desc,
      url: localePath(params.lang, "/projects"),
      siteName: site.name,
      locale: ogLocale[params.lang],
      type: "website",
    },
  };
}

export default function ProjectsPage({ params }: Props) {
  const { lang } = params;
  const t = getDict(lang).projects;
  const abs = (path: string) => `${siteUrl}${localePath(lang, path) === "/" ? "" : localePath(lang, path)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${t.title} — ${site.name}`,
      description: t.desc,
      url: abs("/projects"),
      inLanguage: lang,
      isPartOf: { "@type": "WebSite", name: site.name, url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          ...caseStudies.map((p) => ({ name: localizeProject(p, lang).name, url: abs(`/projects/${p.slug}`) })),
          ...clientWork.map((p) => ({ name: localizeProject(p, lang).name })),
        ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: abs("/") || siteUrl },
        { "@type": "ListItem", position: 2, name: t.heading, item: abs("/projects") },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative overflow-hidden pb-4 pt-32">
        <div className="grid-bg absolute inset-0 -z-10" />
        <Reveal className="container-page max-w-3xl">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-3 text-5xl md:text-6xl">{t.heading}</h1>
          <p className="mt-6 text-lg leading-relaxed text-light/65">{t.desc}</p>
        </Reveal>
      </header>
      <ProductsSection lang={lang} />
      <WorkSection lang={lang} />
    </>
  );
}
