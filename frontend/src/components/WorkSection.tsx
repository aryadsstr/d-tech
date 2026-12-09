"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clientWork as baseWork, localizeProject, sectors, type Sector } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import SectionHeading from "./SectionHeading";

export default function WorkSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).work;
  const clientWork = useMemo(() => baseWork.map((p) => localizeProject(p, lang)), [lang]);
  const [filter, setFilter] = useState<Sector | "All">("All");
  const list = useMemo(
    () => (filter === "All" ? clientWork : clientWork.filter((p) => p.sector === filter)),
    [filter, clientWork],
  );
  const tabs: (Sector | "All")[] = ["All", ...sectors];

  return (
    <section id="work" className="container-page py-24 md:py-32">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        desc={t.desc}
      />

      <div role="tablist" aria-label={t.filterLabel} className="mb-10 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = filter === tab;
          const count = tab === "All" ? clientWork.length : clientWork.filter((p) => p.sector === tab).length;
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active
                  ? "border-primary bg-primary text-dark"
                  : "border-white/15 text-light/70 hover:border-primary/60 hover:text-primary"
              }`}
            >
              {tab === "All" ? t.all : t.sectors[tab]}{" "}
              <span className={active ? "text-dark/60" : "text-light/40"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="card flex flex-col p-6"
            >
              <p className="text-xs uppercase tracking-widest text-light/40">{t.sectors[p.sector]}</p>
              <h3 className="mt-2 text-lg leading-snug">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-light/60">{p.tagline}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
