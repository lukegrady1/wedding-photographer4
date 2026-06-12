import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { img, gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A collection of recent weddings and elopements — quiet, cinematic, and entirely unposed.",
};

function aspectClass(span?: string) {
  if (span === "tall") return "aspect-[3/4]";
  if (span === "wide") return "aspect-[4/3]";
  return "aspect-square";
}

export default function GalleryPage() {
  return (
    <>
      {/* header */}
      <section className="px-6 pb-16 pt-40 md:px-10 md:pt-52">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="eyebrow">Selected work</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="headline mt-7 max-w-4xl text-balance text-6xl text-cream md:text-8xl">
              Moments, kept.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Each of these is a real moment from a real day — no recreations, no
              do-overs. Scroll slowly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* masonry via CSS columns — flows without gaps */}
      <section className="px-6 pb-28 md:px-10 md:pb-40">
        <div className="mx-auto max-w-7xl columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
          {gallery.map((shot, i) => (
            <Reveal
              key={`${shot.id}-${i}`}
              delay={(i % 3) * 100}
              className="mb-4 block break-inside-avoid sm:mb-5"
            >
              <div className={`photo group relative rounded-sm ${aspectClass(shot.span)}`}>
                <Image
                  src={img(shot.id, 1100)}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-xs uppercase tracking-[0.2em] text-cream-dim">
                    {shot.alt}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
