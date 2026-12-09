import { Boxes, Cloud, Code2, Smartphone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const services = [
  {
    icon: Boxes,
    title: "System Analysis & Architecture",
    desc: "Turning business processes into clear requirements, data models and system designs that stay maintainable as they grow.",
    items: ["Requirements & process mapping", "Database & API design", "Integration planning"],
  },
  {
    icon: Code2,
    title: "Fullstack Web Development",
    desc: "Production web apps, admin panels and REST APIs — for government workflows, enterprise tools and startups.",
    items: ["Laravel · Go · .NET", "Vue.js · Next.js · Angular", "Admin dashboards & reporting"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Cross-platform apps with Flutter, connected to your backend with realtime updates, maps, payments and push notifications.",
    items: ["Flutter (Android & iOS)", "Maps, payments, push", "Offline-friendly flows"],
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    desc: "Containerised deployments, CI/CD and hardened servers so releases are boring and uptime isn't.",
    items: ["Docker & Compose", "CI/CD pipelines", "Nginx · Traefik · Caddy"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you"
          desc="One person who speaks both business and infrastructure — from the first workshop to the production server."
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
