"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { navItems } from "@/lib/site";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export default function Navbar({ lang }: { lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = getDict(lang).nav;
  const items = navItems(lang);
  const other: Locale = lang === "en" ? "id" : "en";
  // Tiap bahasa punya root layout sendiri → pakai <a> biasa (muat ulang halaman penuh).
  const switchHref = localePath(other, stripLocale(pathname ?? "/"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const langSwitch = (
    <a
      href={switchHref}
      hrefLang={other}
      lang={other}
      title={t.switchTo}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-light/80 transition-colors hover:border-primary hover:text-primary"
    >
      <Globe size={14} aria-hidden /> {t.switchShort}
      <span className="sr-only"> — {t.switchTo}</span>
    </a>
  );

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open ? "border-b border-white/5 bg-dark/85 py-3 backdrop-blur-md" : "py-5"
      }`}
    >
      <nav className="container-page flex items-center justify-between" aria-label="Main">
        <Link href={localePath(lang, "/")} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/icon.png" alt="" width={36} height={36} />
          <span className="font-display font-semibold tracking-[0.25em] text-primary">D-TECH</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-sm text-light/75 transition-colors hover:text-primary">
                {item.name}
              </Link>
            </li>
          ))}
          <li>{langSwitch}</li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          {langSwitch}
          <button
            type="button"
            className="rounded-md p-2 text-light"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="container-page flex flex-col gap-1 pb-4 pt-3 md:hidden">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-3 text-lg text-light/85 hover:bg-white/5 hover:text-primary"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
