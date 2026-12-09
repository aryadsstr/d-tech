import { clientWork, products } from "@/data/projects";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { localePath, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const stack = [
  "Laravel", "Go", ".NET", "CodeIgniter", "Vue.js", "Next.js", "Angular", "Flutter", "Java",
  "MySQL", "Redis", "SQLite", "Docker", "Nginx", "Traefik", "Caddy", "CI/CD", "Azure", "Midtrans", "Firebase",
];

export default function AboutSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).about;
  const stats = [
    { value: "5+", label: t.stats.years },
    { value: `${clientWork.length + products.length}`, label: t.stats.projects },
    { value: `${new Set(clientWork.map((p) => p.sector)).size}`, label: t.stats.sectors },
    { value: "E2E", label: t.stats.e2e },
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.hi.replace("{name}", site.owner)} />
          <Reveal className="-mt-6 space-y-5 text-lg leading-relaxed text-light/70">
            <p>
              {t.p1[0]}
              <span className="text-light">{t.p1[1]}</span>
              {t.p1[2]}
            </p>
            <p>
              {t.p2[0]}
              <span className="text-primary">{t.p2[1]}</span>
              {t.p2[2]}
            </p>
            <p>
              <span className="text-light">D-Tech</span>
              {t.p3[0]}
              <a href={localePath(lang, "/projects/d-warunk")} className="text-primary underline-offset-4 hover:underline">
                D-Warunk
              </a>
              {t.p3[1]}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="grid grid-cols-2 gap-4 self-center">
          {stats.map((s) => (
            <div key={s.label} className="card p-6">
              <p className="font-display text-3xl font-bold text-primary">{s.value}</p>
              <p className="mt-1 text-sm text-light/55">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="relative mt-20 overflow-hidden border-y border-white/5 py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <ul className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl text-light/35" aria-label={t.stack}>
          {[...stack, ...stack].map((t, i) => (
            <li key={i} aria-hidden={i >= stack.length}>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
