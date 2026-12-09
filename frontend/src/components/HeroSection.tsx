"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Button from "./Button";
import Starfield from "./Starfield";
import ReactiveBackground from "./ReactiveBackground";
import { site } from "@/lib/site";
import { localePath, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).hero;
  const [introB1, introB2] = t.introB.split("{roles}");
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
      <div className="absolute inset-0 -z-10">
        <ReactiveBackground />
        <div className="grid-bg absolute inset-0" />
        <Starfield />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-dark" />
      </div>

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease }}
        className="animate-float-glow"
      >
        <Image src="/icon.png" alt={t.logoAlt} width={132} height={132} priority />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease }}
        className="eyebrow mt-8"
      >
        D-Tech · {site.tagline}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.8, ease }}
        className="mt-5 max-w-4xl text-4xl leading-tight sm:text-5xl md:text-6xl"
      >
        {t.titleA} <span className="text-gradient">{t.titleB}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease }}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-light/70"
      >
        {t.introA} <span className="text-light">{site.owner}</span> {introB1}
        {site.roles.join(" · ").toLowerCase()}
        {introB2}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.8, ease }}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        <Button href={localePath(lang, "/#products")} variant="solid">
          {t.ctaProducts} <ArrowRight size={18} />
        </Button>
        <Button href={localePath(lang, "/#contact")}>{t.ctaProject}</Button>
      </motion.div>

      <a
        href="#products"
        aria-label={t.scroll}
        className="absolute bottom-8 text-light/40 transition-colors hover:text-primary"
      >
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  );
}
