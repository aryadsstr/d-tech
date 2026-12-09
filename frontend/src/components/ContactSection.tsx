"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

const field =
  "w-full rounded-lg border border-white/15 bg-surface/60 px-4 py-3 text-light placeholder:text-light/35 outline-none transition-colors focus:border-primary";

export default function ContactSection() {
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
        setStatus({ kind: "ok", msg: "Thanks! Your message is on its way — I'll reply soon." });
        form.reset();
      } else {
        setStatus({ kind: "error", msg: data.error || "Couldn't send your message. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", msg: "Network error. Please try again." });
    }
  }

  return (
    <section id="contact" className="container-page py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Have a project in mind? <span className="text-gradient">Let&apos;s talk.</span>
              </>
            }
            desc="Need a system designed, an app built or your deployment sorted out? Tell me a bit about it and I'll get back to you."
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
                <span className="mb-1.5 block text-sm text-light/70">Name</span>
                <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-light/70">Email</span>
                <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@company.com" />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm text-light/70">Message</span>
              <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} placeholder="What are you building?" />
            </label>
            {/* honeypot anti-bot: disembunyikan dari manusia */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit" variant="solid" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : "Send message"} <Send size={16} />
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
