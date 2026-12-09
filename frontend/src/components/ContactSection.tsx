"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

const field =
  "w-full rounded-lg border border-white/15 bg-surface/60 px-4 py-3 text-light placeholder:text-light/35 outline-none transition-colors focus:border-primary";

export default function ContactSection({ lang }: { lang: Locale }) {
  const t = getDict(lang).contact;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus({ kind: "ok", msg: t.ok });
        form.reset();
      } else {
        setStatus({ kind: "error", msg: lang === "en" && data.error ? data.error : t.error });
      }
    } catch {
      setStatus({ kind: "error", msg: t.network });
    }
  }

  return (
    <section id="contact" className="container-page py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={
              <>
                {t.titleA} <span className="text-gradient">{t.titleB}</span>
              </>
            }
            desc={t.desc}
          />
          <Reveal>
            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-light/75 hover:border-primary hover:text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="card space-y-4 p-6 md:p-8" noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm text-light/70">{t.name}</span>
                <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder={t.namePh} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-light/70">{t.email}</span>
                <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder={t.emailPh} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm text-light/70">{t.message}</span>
              <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} placeholder={t.messagePh} />
            </label>
            {/* honeypot anti-bot: disembunyikan dari manusia */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit" variant="solid" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? t.sending : t.send} <Send size={16} />
              </Button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${status.kind === "error" ? "text-red-400" : "text-emerald-300"}`}
              >
                {status.msg}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
