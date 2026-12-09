import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, getProject } from "@/data/projects";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import DWarunkMockup from "@/components/DWarunkMockup";
import { site, siteUrl } from "@/lib/site";

const visuals: Record<string, React.ReactNode> = {
  "d-warunk": <DWarunkMockup />,
};

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — case study`,
    description: `${p.tagline} ${p.summary ?? ""}`.trim().slice(0, 300),
    alternates: { canonical: `/projects/${p.slug}` },
    keywords: p.seo?.keywords,
    openGraph: { title: `${p.name} — ${p.tagline}`, url: `/projects/${p.slug}`, type: "article" },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const pageUrl = `${siteUrl}/projects/${p.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: p.name,
      alternateName: p.seo?.alternateName,
      description: p.summary ?? p.tagline,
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
        { "@type": "ListItem", position: 1, name: site.name, item: siteUrl },
        { "@type": "ListItem", position: 2, name: p.name, item: pageUrl },
      ],
    },
  ];

  return (
    <article className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative overflow-hidden pb-16 pt-32">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Link href="/#products" className="inline-flex items-center gap-2 text-sm text-light/60 hover:text-primary">
              <ArrowLeft size={16} /> All products
            </Link>
            <p className="eyebrow mt-8">Case study · {p.sector}</p>
            <h1 className="mt-3 text-5xl md:text-6xl">{p.name}</h1>
            <p className="mt-4 text-2xl text-light/85">{p.tagline}</p>
            {p.summary && <p className="mt-6 text-lg leading-relaxed text-light/65">{p.summary}</p>}
            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              {p.role && (
                <div>
                  <dt className="text-light/40">Role</dt>
                  <dd className="mt-1 text-light/85">{p.role}</dd>
                </div>
              )}
              {p.status && (
                <div>
                  <dt className="text-light/40">Status</dt>
                  <dd className="mt-1 text-light/85">{p.status}</dd>
                </div>
              )}
              {p.platforms && (
                <div className="sm:col-span-2">
                  <dt className="text-light/40">Platforms</dt>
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
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <p className="eyebrow">What it does</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Key features</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
            <p className="eyebrow">Under the hood</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Architecture</h2>
          </Reveal>
          <ol className="mt-10 space-y-3">
            {p.architecture.map((layer, i) => (
              <Reveal key={layer.layer} delay={i * 0.06}>
                <li className="card grid gap-4 p-5 md:grid-cols-[180px_1fr] md:items-center">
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
              {p.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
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
              <h2 className="text-2xl md:text-3xl">Want something like this?</h2>
              <p className="mt-2 text-light/60">I can help you design, build and run it — end to end.</p>
            </div>
            <Button href="/#contact" variant="solid">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
