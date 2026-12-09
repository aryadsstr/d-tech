import Link from "next/link";
import { navItems, site } from "@/lib/site";
import type { Locale } from "@/i18n/config";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="border-t border-white/10 py-10 text-sm text-light/55">
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.owner}. {site.tagline}.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {navItems(lang).map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-primary">
                {n.name}
              </Link>
            </li>
          ))}
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
