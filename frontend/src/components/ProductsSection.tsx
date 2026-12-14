import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localizeProject, products } from "@/data/projects";
import { localePath, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import DWarunkMockup from "./DWarunkMockup";
import DKantorMockup from "./DKantorMockup";
import DTokoMockup from "./DTokoMockup";

/** Visual per produk; produk tanpa visual memakai kartu teks saja. */
const visuals: Record<string, React.ReactNode> = {
  "d-warunk": <DWarunkMockup />,
  "d-kantor": <DKantorMockup />,
  "d-toko": <DTokoMockup />,
};

export default function ProductsSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).products;
  return (
    <section id="products" className="container-page py-24 md:py-32">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={
          <>
            {t.titleA} <span className="text-gradient">{t.titleB}</span> {t.titleC}
          </>
        }
        desc={t.desc}
      />

      <div className="space-y-10">
        {products.map((base) => localizeProject(base, lang)).map((p, i) => (
          <Reveal key={p.slug}>
            <article className="card grid grid-cols-1 items-center gap-10 overflow-hidden p-6 sm:p-8 md:p-12 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-3xl">{p.name}</h3>
                  {p.status && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      {p.status}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-xl text-light/85">{p.tagline}</p>
                {p.summary && <p className="mt-4 leading-relaxed text-light/60">{p.summary}</p>}

                {p.platforms && (
                  <ul className="mt-6 flex flex-wrap gap-2 text-sm text-light/70">
                    {p.platforms.map((pl) => (
                      <li key={pl} className="rounded-full bg-white/5 px-3 py-1">
                        {pl}
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  {p.features?.length ? (
                    <Link
                      href={localePath(lang, `/projects/${p.slug}`)}
                      className="group inline-flex items-center gap-2 font-semibold text-primary"
                    >
                      {t.caseStudy}
                      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  ) : null}
                  {p.links?.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener"
                      className="group inline-flex items-center gap-2 font-semibold text-light/80 hover:text-primary"
                    >
                      {l.label}
                      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className={i % 2 ? "lg:order-1" : ""}>{visuals[p.slug]}</div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <p className="text-center text-sm text-light/45">{t.more}</p>
        </Reveal>
      </div>
    </section>
  );
}
