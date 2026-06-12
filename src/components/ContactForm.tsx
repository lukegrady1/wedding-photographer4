"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success";

const fieldBase =
  "w-full border-b border-line bg-transparent py-3 text-cream placeholder:text-faint focus:border-gold focus:outline-none transition-colors duration-300";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // No backend wired up — simulate a send so the template is fully clickable.
    // Replace with a real action (Resend, Formspree, route handler) when ready.
    window.setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[24rem] flex-col items-start justify-center">
        <span className="font-display text-6xl text-gold">✦</span>
        <h3 className="headline mt-6 text-4xl text-cream md:text-5xl">
          Thank you.
        </h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Your message is on its way. I read every enquiry myself and usually
          reply within a day or two — keep an eye on your inbox.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="link-line mt-8 text-sm uppercase tracking-[0.2em] text-gold"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-cream-dim">Your names</span>
          <input
            required
            name="names"
            placeholder="Alex & Sam"
            className={`${fieldBase} mt-3`}
          />
        </label>
        <label className="block">
          <span className="eyebrow text-cream-dim">Email</span>
          <input
            required
            type="email"
            name="email"
            placeholder="hello@example.com"
            className={`${fieldBase} mt-3`}
          />
        </label>
        <label className="block">
          <span className="eyebrow text-cream-dim">Wedding date</span>
          <input
            name="date"
            placeholder="Roughly when?"
            className={`${fieldBase} mt-3`}
          />
        </label>
        <label className="block">
          <span className="eyebrow text-cream-dim">Venue or location</span>
          <input
            name="venue"
            placeholder="Where are you celebrating?"
            className={`${fieldBase} mt-3`}
          />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow text-cream-dim">Tell me about your day</span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="How you met, what you're planning, what matters most to you…"
          className={`${fieldBase} mt-3 resize-none`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium tracking-wide text-ink transition-all duration-300 hover:bg-gold-bright disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Send enquiry"}
        {status !== "submitting" && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        )}
      </button>
    </form>
  );
}
