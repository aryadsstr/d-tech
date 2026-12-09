import { Boxes, Cloud, Code2, Smartphone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const icons = [Boxes, Code2, Smartphone, Cloud];

export default function ServicesSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).services;
  const services = t.list.map((s, i) => ({ ...s, icon: icons[i] }));
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          desc={t.desc}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="card group h-full p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30 transition-shadow group-hover:shadow-[0_0_25px_-5px_#00E0FF]">
                  <s.icon size={22} />
                </span>
                <h3 className="mt-6 text-xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-light/60">{s.desc}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-light/75">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
