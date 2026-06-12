# UnityMike — Design Brief: "The Field Journal"

A complete, hand-off-ready design brief for a **brand-new** UnityMike wedding
photography site. Give this file to Claude Code in a fresh project and it has
everything it needs to build a distinctive, production-grade site.

> **First instruction to Claude Code:** Invoke the **`bencium-impact-designer`**
> skill and build to the spec below. Commit fully to the aesthetic — no half
> measures, no generic SaaS patterns, no "AI slop." This brief *is* the chosen
> direction; do not re-ask the discovery questions, just execute it with
> precision.

---

## 0. Context: who this is for

**UnityMike** is a journalistic & traditional wedding photographer.

| | |
|---|---|
| **Based** | Central Massachusetts, New England |
| **Experience** | 18 years shooting weddings |
| **Coverage** | Full wedding day, start to finish — "nothing missed" (95% book the whole day) |
| **Signature** | True-to-life color. **No** trendy yellow/orange filters. Honest, timeless, breathtaking. |
| **Booking** | 2026 & 2027 |
| **Voice** | Warm, plain-spoken, confident, anti-trend. A craftsman, not an influencer. |

**Nav / pages:** Weddings · Portfolio · Services · FAQ · Testimonials · Field
Notes (blog) · Contact. **Socials:** Facebook, YouTube, Instagram, LinkedIn.

> ⚠️ This is a *different* design from the other UnityMike site (which was a dark,
> cinematic, gold-on-charcoal Fraunces build). **Do not** reuse that palette,
> fonts, or mood. This brief is intentionally its opposite: **light, printed,
> documentary.** Variety is the point.

---

## 1. The concept

**"The Field Journal."** A photojournalist's printed dispatch — part broadsheet
newspaper, part field notebook. Warm newsprint paper, heavy editorial type, a
single printer's-red accent, ruled column lines, datelines, and typewriter
captions. The *photographs* are the headline; the design is the masthead and
margin around them. It directly dramatizes the brand: **journalistic**,
**true-color**, **eighteen years on the record.**

**Tone (per skill's options):** *Editorial / magazine* crossed with *Riso /
weathered print*. Confident, tactile, analog, honest.

**The one thing people remember:** it feels like holding a beautifully printed
wedding broadsheet — real ink, real paper, real color — not a website.

---

## 2. Color system

Light, warm, printed. True-color photography pops against paper. **One** hot
accent (printer's red), used sparingly for punch.

```css
/* Paper / neutrals (warm) */
--paper:        #f3efe6;  /* page background — warm newsprint */
--paper-2:      #ece6d8;  /* raised panels, alternating bands */
--paper-edge:   #ddd5c3;  /* hairlines, column rules, borders */
--ink:          #1c1916;  /* primary text — warm near-black, NOT pure #000 */
--ink-soft:     #564f45;  /* secondary text */
--ink-faint:    #8a8073;  /* captions, metadata */

/* Accent — printer's red (the only saturated color) */
--press-red:    #c8341f;  /* CTAs, rules, emphasis, the masthead bullet */
--press-red-dk: #9f2715;  /* hover / pressed */

/* Optional second ink for variety in data/labels */
--press-blue:   #20405a;  /* use rarely — dateline stamps, tags */
```

**Rules**
- Background is **always** paper. No dark sections (that's the other site).
- Red is a scalpel, not a paint roller: buttons, a key underline, the ✱ bullet,
  active nav, one or two pull-quotes. Never red backgrounds on large areas.
- Let the photos supply the color. Everything else is ink-on-paper.
- WCAG AA: `--ink` on `--paper` ≈ 13:1. `--press-red` on `--paper` passes for
  large text/UI; for small red text use `--press-red-dk`.

---

## 3. Typography

Three characterful families. **Avoid Inter, Roboto, Arial, Space Grotesk.**

| Role | Font (Google) | Usage |
|---|---|---|
| **Masthead / display** | **Archivo** (variable; use 700–900, can stretch wide) | Huge editorial headlines, section titles, the logo wordmark. Industrial, newsprint-bold. |
| **Body / reading** | **Newsreader** (variable; 300–500, italic available) | Paragraphs, intros, long-form "Field Notes". A literary news serif — honors "journalistic." |
| **Labels / captions / data** | **Space Mono** (400/700) | Photo credits, datelines, eyebrows, nav meta, prices, form labels, the ticker. Typewriter "field notes" energy. |

**Implementation (Next.js):**
```ts
import { Archivo, Newsreader, Space_Mono } from "next/font/google";
```

**Scale (fluid, Perfect Fourth ~1.333):**
- Display hero: `clamp(3rem, 9vw, 8.5rem)`, Archivo 800, `letter-spacing:-0.03em`,
  `line-height:0.92`.
- Section heading: `clamp(2rem, 5vw, 4.5rem)`, Archivo 700.
- Lead/intro: `clamp(1.25rem, 2vw, 1.6rem)`, Newsreader 400.
- Body: `1.0625rem`, Newsreader 400, `line-height:1.6`, max 68ch.
- Eyebrow/label/caption: `0.72rem`, Space Mono 400, `letter-spacing:0.18em`,
  `text-transform:uppercase`.

**Signature type moves**
- Masthead wordmark: `UNITYMIKE` in Archivo black + a small red `✱` + a Space
  Mono kicker underneath: `EST. 2007 · CENTRAL MASS · WEDDINGS ON THE RECORD`.
- Pull-quotes set in **Newsreader italic**, large, with a red vertical rule.
- All photo captions in Space Mono, like a press photo credit:
  `FIG. 04 — LAKESIDE FIRST LOOK · STERLING, MA`.

---

## 4. Texture & atmosphere (do these — they make it feel printed)

1. **Paper grain** — faint fractal-noise SVG over `body::before`, `opacity:0.04`,
   `mix-blend-mode:multiply`, `pointer-events:none`.
2. **Column rules** — thin `--paper-edge` vertical/horizontal hairlines framing
   content blocks, like a newspaper grid. 1px, not boxes.
3. **Halftone dots** — a CSS radial-gradient dot pattern as a decorative band
   behind a stat or section number (subtle, `--paper-edge` dots on paper).
4. **Datelines & registration marks** — tiny corner crop marks `⌐ ¬ ∟ ⌐` and
   `↳ NO. 014 · 2026 EDITION` stamps in Space Mono in section corners.
5. **Ink underlines** — key phrases underlined with a slightly irregular red
   stroke (SVG squiggle or `text-decoration` with `text-underline-offset`),
   echoing the real site's hand-annotation habit — but refined, not childish.

**Banned:** glassmorphism, blurred blobs, neon gradients, dark hero, gold luxe
(that's the other build), drop-shadow-heavy "cards." Keep it flat, inked, ruled.

---

## 5. Layout language

- **Broadsheet grid:** a real 12-column grid with visible column rules. Break it
  deliberately — let a photo bleed across columns, let a headline overhang the
  margin.
- **Asymmetry & overlap:** captions overlap photo corners; numbers sit in the
  margin; headlines are left-locked, not centered.
- **Generous margins** like a printed page; content max-width ~1280px with fat
  outer gutters on desktop.
- **Alternating bands:** `--paper` and `--paper-2` to separate sections, divided
  by a 1px `--paper-edge` rule with a Space Mono section label sitting on the rule.

---

## 6. Page-by-page

### Home
1. **Masthead hero** — wordmark + kicker; giant Archivo headline
   *"Your whole wedding day, on the record."*; Newsreader lead about journalistic,
   true-color coverage; red CTA `INQUIRE — 2026 / 2027`; a single strong
   full-color photo to the side, captioned in Space Mono. Corner crop marks +
   dateline.
2. **Ticker** — Space Mono marquee: `JOURNALISTIC ✱ TRADITIONAL ✱ TRUE COLOR ✱
   NOTHING MISSED ✱ CENTRAL MASS ✱` (pause on hover).
3. **Stat row** — three counters animating on scroll: `18 YEARS` · `95% BOOK THE
   FULL DAY` · `2 PHOTOGRAPHERS`. Halftone band behind one.
4. **Statement** — big Newsreader paragraph on the "no yellow/orange filters,
   true-to-life" philosophy, with red ink underlines on key phrases.
5. **Recent work** — broadsheet photo grid (varied sizes, bleed one across
   columns), each captioned `FIG. NN — …`.
6. **About teaser** — portrait + short bio, "18 years behind the camera in New
   England."
7. **Testimonials** — newspaper pull-quotes, Newsreader italic, red rule, couple
   names in Space Mono.
8. **Closing CTA band** — `LET'S GET YOUR DATE ON THE BOOK.`

### Portfolio / Weddings
Full broadsheet gallery. CSS **columns** masonry (flows without gaps). Hover
reveals a Space Mono caption strip (venue · town, MA). Optional filter chips
(by season / venue type) as Space Mono tags.

### Services
Three coverage tiers as **ruled ledger rows** (not floaty cards): name in
Archivo, price in Space Mono, inclusions as a checklist with red `✱` bullets.
Feature the full-day package. Add an honest FAQ accordion below (matches real
site's FAQ nav).

### Field Notes (blog index)
Literary index — Newsreader article list with datelines, Space Mono categories,
red read-more links. This is where the "journal" concept shines.

### About
Editorial feature spread: large portrait, Archivo headline, Newsreader long-form
story (18 years, New England, why true color). A facts ledger (Based / Since /
Weddings a year / Travels).

### Contact
Two columns: left = Newsreader invitation + Space Mono contact details + socials;
right = an inquiry form styled like a **fill-in field form** — underline inputs,
Space Mono labels, red submit `SEND DISPATCH`. (Wire to a real handler — Resend /
Formspree / route handler — or simulate with a success state if no backend.)

---

## 7. Motion (purposeful, editorial)

- **Headline reveal:** clip-path wipe upward on load, staggered lines (~120ms).
- **Photos "develop in":** on scroll into view, fade + slight `filter` from
  desaturated→full color over ~900ms (nods to true-color processing). Use
  IntersectionObserver; respect `prefers-reduced-motion`.
- **Stat counters:** count up when visible, ease-out.
- **Ticker:** seamless CSS marquee, pause on hover.
- **Hover:** photos lift `translateY(-4px)` + caption strip slides up; links use a
  red underline wipe (`transform: scaleX` origin-swap).
- Keep it restrained — this is a printed paper, not a motion reel. One
  well-orchestrated load + scroll-develop beats scattered micro-animations.

---

## 8. Tech stack (recommended)

- **Next.js (App Router) + TypeScript + Tailwind CSS v4** (`@theme` tokens in
  `globals.css` mapping the colors/fonts above).
- Fonts via `next/font/google` (Archivo, Newsreader, Space Mono).
- `next/image` for photography; configure `images.remotePatterns` for
  `images.unsplash.com` while prototyping. **Verify every placeholder photo
  returns HTTP 200 before committing it**, and confirm portraits are actually
  people (don't trust a guessed Unsplash ID).
- A small `Reveal` client component wrapping IntersectionObserver for
  scroll-develop + counters.
- Accessibility: semantic landmarks, visible focus rings (use `--press-red`),
  44px touch targets, keyboard-navigable accordion/nav, alt text on every photo.

---

## 9. Definition of done

- [ ] Light newsprint aesthetic, **not** the dark/gold build.
- [ ] Archivo + Newsreader + Space Mono, all loaded and used per roles.
- [ ] Printer's-red used sparingly; photos carry the color.
- [ ] Paper grain + column rules + datelines + crop marks present.
- [ ] All 6 pages built and internally linked; mobile nav works.
- [ ] Photos develop-in on scroll; counters animate; ticker loops.
- [ ] Production build passes; verified in a browser at desktop + mobile widths.
- [ ] Brand voice honored: journalistic, true-color, 18 years, nothing missed.

> Build it like a senior editorial designer would defend it. Make it feel
> printed, honest, and unmistakably UnityMike.
