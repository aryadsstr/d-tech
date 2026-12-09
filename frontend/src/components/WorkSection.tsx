"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clientWork, sectors, type Sector } from "@/data/projects";
import SectionHeading from "./SectionHeading";

export default function WorkSection() {
  const [filter, setFilter] = useState<Sector | "All">("All");
  const list = useMemo(
    () => (filter === "All" ? clientWork : clientWork.filter((p) => p.sector === filter)),
    [filter],
  );
  const tabs: (Sector | "All")[] = ["All", ...sectors];

  return (
    <section id="work" className="container-page py-24 md:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title="Systems I've delivered for clients"
        desc="Government, enterprise and manufacturing platforms I've analysed, built or deployed over the years."
      />

      <div role="tablist" aria-label="Filter by sector" className="mb-10 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = filter === t;
          const count = t === "All" ? clientWork.length : clientWork.filter((p) => p.sector === t).length;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(t)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active
                  ? "border-primary bg-primary text-dark"
                  : "border-white/15 text-light/70 hover:border-primary/60 hover:text-primary"
              }`}
            >
              {t} <span className={active ? "text-dark/60" : "text-light/40"}>{count}</span>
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
              <p className="text-xs uppercase tracking-widest text-light/40">{p.sector}</p>
              <h3 className="mt-2 text-lg leading-snug">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-light/60">{p.tagline}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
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
