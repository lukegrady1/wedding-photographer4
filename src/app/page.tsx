import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { img, HERO_ID, PORTRAIT_ID, featured, testimonials } from "@/lib/content";

const marqueeWords = [
  "Documentary",
  "Cinematic",
  "Unposed",
  "Timeless",
  "Quiet",
  "Honest",
];

export default function Home() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <Image
          src={img(HERO_ID, 2200)}
          alt="A couple holding each other close at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ filter: "saturate(0.9) contrast(1.05) brightness(0.82)" }}
        />
        {/* gradient scrims for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
          <p
            className="eyebrow mb-8"
            style={{ animation: "fadeUp 1s var(--ease-out-soft) both" }}
          >
            UnityMike — Wedding Photography
          </p>
          <h1 className="headline max-w-4xl text-balance text-[3.4rem] leading-[0.95] text-cream sm:text-7xl md:text-[6.5rem]">
            <span
              className="block"
              style={{ animation: "fadeUp 1s 0.1s var(--ease-out-soft) both" }}
            >
              The day,
            </span>
            <span
              className="block italic text-gold"
              style={{ animation: "fadeUp 1s 0.25s var(--ease-out-soft) both" }}
            >
              honestly remembered.
            </span>
          </h1>
          <div
            className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center"
            style={{ animation: "fadeUp 1s 0.45s var(--ease-out-soft) both" }}
          >
            <p className="max-w-md text-lg leading-relaxed text-cream-dim">
              Cinematic, documentary photography for couples who want to feel the
              day again — not pose through it.
            </p>
            <Link
              href="/gallery"
              className="link-line w-fit text-sm uppercase tracking-[0.2em] text-cream"
            >
              View the gallery
            </Link>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-faint md:flex">
          <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-faint to-transparent" />
        </div>
      </section>

      {/* ───────────── Marquee ───────────── */}
      <div className="marquee-group overflow-hidden border-y border-line bg-ink py-6">
        <div className="marquee">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="flex items-center">
              <span className="font-display text-2xl italic text-cream-dim md:text-3xl">
                {w}
              </span>
              <span className="mx-8 text-gold md:mx-12">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ───────────── Intro statement ───────────── */}
      <section className="mx-auto max-w-5xl px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="eyebrow">The approach</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="headline mt-8 text-balance text-3xl leading-[1.15] text-cream md:text-5xl md:leading-[1.12]">
            I photograph weddings the way you&apos;ll want to remember them —{" "}
            <span className="text-muted">
              the half-caught glances, the speeches that break, the last song
              when the room is finally yours.
            </span>{" "}
            Nothing staged, nothing rushed.
          </p>
        </Reveal>
      </section>

      {/* ───────────── Featured work ───────────── */}
      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10 md:pb-40">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="headline text-4xl text-cream md:text-6xl">
              Recent work
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link
              href="/gallery"
              className="link-line text-sm uppercase tracking-[0.2em] text-gold"
            >
              See the full gallery
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((shot, i) => (
            <Reveal
              key={shot.id}
              delay={i * 120}
              className={`photo group rounded-sm ${
                i % 2 === 0 ? "lg:mt-0" : "lg:mt-12"
              } aspect-[3/4]`}
            >
              <Image
                src={img(shot.id, 900)}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── About teaser (split) ───────────── */}
      <section className="border-t border-line bg-ink-soft">
        <div className="mx-auto grid max-w-7xl gap-0 md:grid-cols-2">
          <Reveal className="photo relative min-h-[60vh] md:min-h-[80vh]">
            <Image
              src={img(PORTRAIT_ID, 1200)}
              alt="UnityMike, photographer, working at a wedding"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>

          <div className="flex flex-col justify-center px-6 py-20 md:px-16 md:py-0">
            <Reveal>
              <p className="eyebrow">Behind the camera</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="headline mt-7 text-4xl text-cream md:text-6xl">
                Hello, I&apos;m Mike.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
                For over a decade I&apos;ve been the quiet one at the edge of the
                room — the one who notices the grandmother wiping her eyes and
                the groom&apos;s hands shaking before the vows. I shoot on a
                blend of digital and film, and I&apos;d rather catch a real
                moment than build a perfect one.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <Link
                href="/about"
                className="link-line mt-9 w-fit text-sm uppercase tracking-[0.2em] text-gold"
              >
                More about me
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Testimonials ───────────── */}
      <section className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <Reveal className="mb-16 text-center">
          <p className="eyebrow">Kind words</p>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 140} className="flex flex-col">
              <span className="font-display text-6xl leading-none text-gold/50">
                &ldquo;
              </span>
              <blockquote className="mt-4 flex-1 font-display text-xl italic leading-relaxed text-cream-dim">
                {t.quote}
              </blockquote>
              <footer className="mt-8 border-t border-line pt-5">
                <p className="text-sm font-medium text-cream">{t.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-faint">
                  {t.place}
                </p>
              </footer>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
