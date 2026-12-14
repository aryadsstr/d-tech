import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, getProject, localizeProject } from "@/data/projects";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import DWarunkMockup from "@/components/DWarunkMockup";
import DKantorMockup from "@/components/DKantorMockup";
import DTokoMockup from "@/components/DTokoMockup";
import { site, siteUrl } from "@/lib/site";
import { languageAlternates, localePath, ogLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const visuals: Record<string, React.ReactNode> = {
  "d-warunk": <DWarunkMockup />,
  "d-kantor": <DKantorMockup />,
  "d-toko": <DTokoMockup />,
};

type Props = { params: { lang: Locale; slug: string } };

function load(params: Props["params"]) {
  const base = getProject(params.slug);
  return base ? localizeProject(base, params.lang) : undefined;
}

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: Props): Metadata {
  const p = load(params);
  if (!p) return {};
  const path = `/projects/${p.slug}`;
  return {
    title: getDict(params.lang).project.pageTitle.replace("{name}", p.name),
    description: `${p.tagline} ${p.summary ?? ""}`.trim().slice(0, 300),
    alternates: { canonical: localePath(params.lang, path), languages: languageAlternates(path) },
    keywords: p.seo?.keywords,
    openGraph: {
      title: `${p.name} — ${p.tagline}`,
      url: localePath(params.lang, path),
      locale: ogLocale[params.lang],
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: Props) {
  const p = load(params);
  if (!p) notFound();
  const dict = getDict(params.lang);
  const t = dict.project;
  const to = (path: string) => localePath(params.lang, path);

  const homeUrl = `${siteUrl}${to("/") === "/" ? "" : to("/")}`;
  const pageUrl = `${siteUrl}${to(`/projects/${p.slug}`)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: p.name,
      alternateName: p.seo?.alternateName,
      description: p.summary ?? p.tagline,
      inLanguage: params.lang,
      applicationCategory: p.seo?.applicationCategory,
      operatingSystem: p.seo?.operatingSystem,
      url: p.links?.[0]?.href ?? pageUrl,
      image: `${siteUrl}/opengraph-image`,
      author: { "@type": "Person", name: site.owner, url: siteUrl },
      publisher: { "@type": "Organization", name: site.name, url: siteUrl },
      offers: { "@type": "Offer", price: 0, priceCurrency: "IDR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
        { "@type": "ListItem", position: 2, name: dict.projects.heading, item: `${siteUrl}${to("/projects")}` },
        { "@type": "ListItem", position: 3, name: p.name, item: pageUrl },
      ],
    },
  ];

  return (
    <article className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative overflow-hidden pb-16 pt-32">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Link href={to("/projects")} className="inline-flex items-center gap-2 text-sm text-light/60 hover:text-primary">
              <ArrowLeft size={16} /> {t.allProducts}
            </Link>
            <p className="eyebrow mt-8">
              {t.eyebrow} · {dict.work.sectors[p.sector]}
            </p>
            <h1 className="mt-3 text-5xl md:text-6xl">{p.name}</h1>
            <p className="mt-4 text-2xl text-light/85">{p.tagline}</p>
            {p.summary && <p className="mt-6 text-lg leading-relaxed text-light/65">{p.summary}</p>}
            <dl className="mt-8 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              {p.role && (
                <div>
                  <dt className="text-light/40">{t.role}</dt>
                  <dd className="mt-1 text-light/85">{p.role}</dd>
                </div>
              )}
              {p.status && (
                <div>
                  <dt className="text-light/40">{t.status}</dt>
                  <dd className="mt-1 text-light/85">{p.status}</dd>
                </div>
              )}
              {p.platforms && (
                <div className="sm:col-span-2">
                  <dt className="text-light/40">{t.platforms}</dt>
                  <dd className="mt-1 text-light/85">{p.platforms.join(" · ")}</dd>
                </div>
              )}
            </dl>
            {p.links?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <Button key={l.href} href={l.href} external>
                    {l.label} <ArrowUpRight size={16} />
                  </Button>
                ))}
              </div>
            ) : null}
          </Reveal>
          <Reveal delay={0.15}>{visuals[p.slug]}</Reveal>
        </div>
      </header>

      {p.highlights && (
        <section className="container-page">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.06}>
                <li className="card h-full p-6">
                  <p className="font-display text-2xl font-bold text-primary">{h.value}</p>
                  <p className="mt-1 text-sm text-light/55">{h.label}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {p.features && (
        <section className="container-page mt-24">
          <Reveal>
            <p className="eyebrow">{t.whatItDoes}</p>
            <h2 className="mt-3 text-3xl md:text-4xl">{t.keyFeatures}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.06}>
                <div className="card h-full p-6">
                  <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-light/60">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {p.architecture && (
        <section className="container-page mt-24">
          <Reveal>
            <p className="eyebrow">{t.underTheHood}</p>
            <h2 className="mt-3 text-3xl md:text-4xl">{t.architecture}</h2>
          </Reveal>
          <ol className="mt-10 space-y-3">
            {p.architecture.map((layer, i) => (
              <Reveal key={layer.layer} delay={i * 0.06}>
                <li className="card grid grid-cols-1 gap-4 p-5 md:grid-cols-[180px_1fr] md:items-center">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{layer.layer}</p>
                  <ul className="flex flex-wrap gap-2">
                    {layer.items.map((it) => (
                      <li key={it} className="rounded-lg border border-white/10 bg-dark/60 px-3 py-2 text-sm text-light/80">
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <ul className="mt-10 flex flex-wrap gap-2">
              {p.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      <section className="container-page mt-24">
        <Reveal>
          <div className="card flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-2xl md:text-3xl">{t.ctaTitle}</h2>
              <p className="mt-2 text-light/60">{t.ctaDesc}</p>
            </div>
            <Button href={to("/#contact")} variant="solid">
              {t.ctaButton}
            </Button>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
