import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { img, PORTRAIT_ID } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet UnityMike — a documentary wedding photographer based in the South West, shooting on a blend of digital and film.",
};

const facts = [
  { k: "Based in", v: "Bristol, South West UK" },
  { k: "Shooting since", v: "2012" },
  { k: "Weddings a year", v: "Around 20" },
  { k: "Travels", v: "UK & worldwide" },
];

export default function AboutPage() {
  return (
    <>
      {/* hero split */}
      <section className="px-6 pb-20 pt-40 md:px-10 md:pt-52">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow">The photographer</p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="headline mt-7 text-balance text-6xl text-cream md:text-8xl">
                I&apos;m Mike — and I&apos;d rather notice than direct.
              </h1>
            </Reveal>
          </div>
          <Reveal delay={150} className="photo rounded-sm md:col-span-5">
            <div className="relative aspect-[4/5]">
              <Image
                src={img(PORTRAIT_ID, 1100)}
                alt="Portrait of Mike, wedding photographer"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* story */}
      <section className="border-t border-line px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="headline sticky top-32 text-3xl text-gold md:text-4xl">
              A little
              <br />
              backstory.
            </h2>
          </Reveal>
          <div className="space-y-7 text-lg leading-relaxed text-muted">
            <Reveal>
              <p>
                I came to weddings sideways. I trained as a documentary
                photographer, spent years making quiet pictures of people who
                forgot I was there, and realised one day that a wedding is just
                the most concentrated version of that — a whole life&apos;s worth
                of feeling packed into a single afternoon.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p>
                <span className="text-cream">
                  I don&apos;t do shot lists or stiff line-ups.
                </span>{" "}
                I&apos;ll guide you when it helps — finding good light, giving
                you a moment alone — but mostly I stay out of the way and let the
                day be the day. The best frames almost always happen when no
                one&apos;s performing.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p>
                I shoot on a blend of digital and 35mm film, which gives the
                work its warmth and grain — a little bit cinematic, a little bit
                timeless, the way you&apos;ll want to remember it in thirty
                years.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="font-display text-2xl italic text-cream">
                When you look back, I want you to feel the day — not just see it.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* facts strip */}
      <section className="border-y border-line bg-ink-soft px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 100}>
              <p className="eyebrow">{f.k}</p>
              <p className="mt-3 font-display text-2xl text-cream md:text-3xl">
                {f.v}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* image band */}
      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {["1583939003579-730e3918a45a", "1537633552985-df8429e8048b", "1606216794074-735e91aa2c92"].map(
            (id, i) => (
              <Reveal
                key={id}
                delay={i * 120}
                className={`photo rounded-sm ${
                  i === 1 ? "aspect-[3/4] md:-mt-10" : "aspect-[3/4]"
                }`}
              >
                <Image
                  src={img(id, 900)}
                  alt="A frame from a recent wedding"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </Reveal>
            )
          )}
        </div>
      </section>

      <CTA />
    </>
  );
}
