import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { services, process } from "@/lib/content";

export const metadata: Metadata = {
  title: "Investment",
  description:
    "Wedding photography collections from UnityMike — elopements, full-day coverage, and heirloom albums.",
};

export default function InvestmentPage() {
  return (
    <>
      {/* header */}
      <section className="px-6 pb-16 pt-40 md:px-10 md:pt-52">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="eyebrow">Investment</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="headline mt-7 max-w-4xl text-balance text-6xl text-cream md:text-8xl">
              Collections.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Three starting points — but every wedding is different, so every
              quote is too. Tell me what you&apos;re planning and I&apos;ll build
              something that fits.
            </p>
          </Reveal>
        </div>
      </section>

      {/* pricing cards */}
      <section className="px-6 pb-28 md:px-10 md:pb-40">
        <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.name}
              delay={i * 130}
              className={`flex h-full flex-col rounded-lg border p-8 transition-colors duration-500 md:p-10 ${
                s.featured
                  ? "border-gold/50 bg-ink-raised lg:-mt-6 lg:pb-16"
                  : "border-line bg-ink-soft hover:border-faint"
              }`}
            >
              {s.featured && (
                <span className="mb-6 w-fit rounded-full bg-gold px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-ink">
                  Most chosen
                </span>
              )}
              <h2 className="font-display text-3xl text-cream">{s.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {s.summary}
              </p>
              <p className="mt-7 font-display text-4xl text-gold">{s.price}</p>

              <span className="rule my-8 w-full opacity-40" />

              <ul className="flex-1 space-y-4">
                {s.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 text-sm text-cream-dim"
                  >
                    <span className="mt-1.5 text-gold">✦</span>
                    {inc}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                  s.featured
                    ? "bg-gold text-ink hover:bg-gold-bright"
                    : "border border-line text-cream hover:border-gold hover:text-gold"
                }`}
              >
                Enquire about {s.name}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-faint">
            All collections include travel within the South West, a private
            online gallery, and a personal print release. Albums, second
            shooters, and additional hours can be added to any package.
          </p>
        </Reveal>
      </section>

      {/* process */}
      <section className="border-t border-line bg-ink-soft px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <p className="eyebrow">How it works</p>
            <h2 className="headline mt-7 text-5xl text-cream md:text-7xl">
              From hello to heirloom.
            </h2>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal
                key={p.step}
                delay={i * 110}
                className="flex flex-col bg-ink-soft p-8 md:p-10"
              >
                <span className="font-display text-5xl text-gold/40">
                  {p.step}
                </span>
                <h3 className="mt-6 font-display text-2xl text-cream">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
