import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { img } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Enquire about your wedding date with UnityMike. A limited number of weddings are taken each year.",
};

const details = [
  { k: "Email", v: "hello@unitymike.com", href: "mailto:hello@unitymike.com" },
  { k: "Phone", v: "+44 (0)117 496 0000", href: "tel:+441174960000" },
  { k: "Instagram", v: "@unitymike", href: "https://instagram.com" },
  { k: "Based in", v: "Bristol — travelling worldwide" },
];

export default function ContactPage() {
  return (
    <section className="px-6 pb-28 pt-40 md:px-10 md:pb-40 md:pt-52">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        {/* left: intro + details + image */}
        <div>
          <Reveal>
            <p className="eyebrow">Enquiries</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="headline mt-7 text-balance text-6xl text-cream md:text-8xl">
              Let&apos;s begin.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              I take a limited number of weddings each year. Send me a few
              details and I&apos;ll be in touch personally — no auto-replies, no
              sales funnel, just a real conversation.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <dl className="mt-12 grid grid-cols-2 gap-8">
              {details.map((d) => (
                <div key={d.k}>
                  <dt className="eyebrow">{d.k}</dt>
                  <dd className="mt-2 text-cream-dim">
                    {d.href ? (
                      <a href={d.href} className="link-line hover:text-cream">
                        {d.v}
                      </a>
                    ) : (
                      d.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={400} className="photo mt-14 hidden rounded-sm lg:block">
            <div className="relative aspect-[16/9]">
              <Image
                src={img("1522673607200-164d1b6ce486", 1100)}
                alt="A couple beneath string lights at dusk"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* right: form */}
        <Reveal delay={200} className="lg:pt-4">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
