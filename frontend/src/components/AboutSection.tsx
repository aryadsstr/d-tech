import { clientWork, products } from "@/data/projects";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const stack = [
  "Laravel", "Go", ".NET", "CodeIgniter", "Vue.js", "Next.js", "Angular", "Flutter", "Java",
  "MySQL", "Redis", "SQLite", "Docker", "Nginx", "Traefik", "Caddy", "CI/CD", "Azure", "Midtrans", "Firebase",
];

export default function AboutSection() {
  const stats = [
    { value: "5+", label: "years building software" },
    { value: `${clientWork.length + products.length}`, label: "projects delivered" },
    { value: `${new Set(clientWork.map((p) => p.sector)).size}`, label: "sectors served" },
    { value: "E2E", label: "web, mobile & ops" },
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading eyebrow="About" title={<>Hi, I&apos;m {site.owner}.</>} />
          <Reveal className="-mt-6 space-y-5 text-lg leading-relaxed text-light/70">
            <p>
              I&apos;m a <span className="text-light">system analyst, fullstack developer and DevOps engineer</span> who
              loves building systems that are scalable, maintainable and actually pleasant to use — from the database
              schema to the button users tap.
            </p>
            <p>
              Over <span className="text-primary">5+ years</span> I&apos;ve worked on government, enterprise and public
              platforms with Laravel, Go, Vue.js and Flutter, shipped with Docker, Nginx and CI/CD pipelines. My
              strengths are system architecture, API integration and automating the path to production.
            </p>
            <p>
              <span className="text-light">D-Tech</span> is where I build my own products — like{" "}
              <a href="/projects/d-warunk" className="text-primary underline-offset-4 hover:underline">
                D-Warunk
              </a>{" "}
              — and take on client work, based in {site.location.split(",")[0]}.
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
        <ul className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl text-light/35" aria-label="Tech stack">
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
