import Link from "next/link";

const linkCols = [
  {
    heading: "Explore",
    links: [
      { href: "/gallery", label: "Gallery" },
      { href: "/about", label: "About" },
      { href: "/investment", label: "Investment" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Elsewhere",
    links: [
      { href: "https://instagram.com", label: "Instagram" },
      { href: "https://pinterest.com", label: "Pinterest" },
      { href: "https://vimeo.com", label: "Vimeo" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink-soft">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-display text-3xl text-cream">
              Unity<span className="text-gold">Mike</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Quiet, cinematic wedding photography for couples who would rather
              live the day than perform it. Based in the South West, travelling
              wherever the story leads.
            </p>
          </div>

          {linkCols.map((col) => (
            <div key={col.heading}>
              <h3 className="eyebrow mb-5">{col.heading}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="link-line text-sm text-cream-dim transition-colors hover:text-cream"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-faint md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} UnityMike Photography. All rights reserved.</p>
          <p className="tracking-wider">
            Made with light, somewhere near the sea.
          </p>
        </div>
      </div>
    </footer>
  );
}
