import Link from "next/link";
import { headers } from "next/headers";
import { isLocale, localePath } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export default function NotFound() {
  const raw = headers().get("x-locale") ?? "en";
  const lang = isLocale(raw) ? raw : "en";
  const t = getDict(lang).notFound;
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl md:text-5xl">{t.title}</h1>
      <p className="mt-4 text-light/60">{t.desc}</p>
      <Link
        href={localePath(lang, "/")}
        className="mt-8 rounded-lg border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-dark"
      >
        {t.back}
      </Link>
    </section>
  );
}
