import Link from "next/link";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink-soft px-6 py-28 md:px-10 md:py-40">
      {/* ambient gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(198,166,103,0.55), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">Enquiries open for 2026 & 2027</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline mt-7 text-balance text-5xl text-cream md:text-7xl">
            Let&apos;s tell the story of
            <span className="italic text-gold"> your day.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted">
            I take a limited number of weddings each year so every couple gets my
            full attention. Tell me your date and let&apos;s see if it&apos;s a fit.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <Link
            href="/contact"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium tracking-wide text-ink transition-all duration-300 hover:bg-gold-bright"
          >
            Start a conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
