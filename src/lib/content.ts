// Curated, verified Unsplash photo IDs (all return HTTP 200).
// Swap these for UnityMike's real photography when ready.

const U = "https://images.unsplash.com/photo-";

export function img(id: string, w = 1600) {
  return `${U}${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export type Shot = {
  id: string;
  alt: string;
  span?: "tall" | "wide" | "normal";
};

export const HERO_ID = "1519741497674-611481863552";
export const PORTRAIT_ID = "1500648767791-00dcc994a43e";

export const gallery: Shot[] = [
  { id: "1465495976277-4387d4b0b4c6", alt: "Couple embracing at golden hour", span: "tall" },
  { id: "1511285560929-80b456fea0bc", alt: "Reception table set for the celebration", span: "normal" },
  { id: "1469371670807-013ccf25f16a", alt: "Bride and groom walking together", span: "normal" },
  { id: "1583939003579-730e3918a45a", alt: "Bride in soft window light", span: "tall" },
  { id: "1519225421980-715cb0215aed", alt: "Ceremony moment under the arch", span: "wide" },
  { id: "1606216794074-735e91aa2c92", alt: "First dance held close", span: "normal" },
  { id: "1537633552985-df8429e8048b", alt: "Silhouette against the evening sky", span: "tall" },
  { id: "1460978812857-470ed1c77af0", alt: "Wedding rings resting on linen", span: "normal" },
  { id: "1525258946800-98cfd641d0de", alt: "Quiet exchange between the couple", span: "normal" },
  { id: "1522413452208-996ff3f3e740", alt: "Bouquet of garden flowers", span: "normal" },
  { id: "1530103862676-de8c9debad1d", alt: "Candid laughter on the dance floor", span: "wide" },
  { id: "1591604466107-ec97de577aff", alt: "Tender portrait in the long grass", span: "tall" },
  { id: "1438962136829-452260720431", alt: "Vows beneath open sky", span: "normal" },
  { id: "1604017011826-d3b4c23f8914", alt: "Detail of the wedding gown", span: "normal" },
  { id: "1511795409834-ef04bbd61622", alt: "Guests raising a toast", span: "wide" },
  { id: "1522673607200-164d1b6ce486", alt: "Couple beneath string lights", span: "tall" },
];

export const featured: Shot[] = [
  { id: "1465495976277-4387d4b0b4c6", alt: "Couple embracing at golden hour" },
  { id: "1583939003579-730e3918a45a", alt: "Bride in soft window light" },
  { id: "1537633552985-df8429e8048b", alt: "Silhouette against the evening sky" },
  { id: "1606216794074-735e91aa2c92", alt: "First dance held close" },
];

export const testimonials = [
  {
    quote:
      "Mike disappeared into the day and came back with our entire wedding distilled into photographs. We relive it every time we open the album.",
    name: "Hannah & Theo",
    place: "Hartwell Barn, Somerset",
  },
  {
    quote:
      "Not a single stiff pose. Just us, exactly as we are, lit like a film. These are the most us photographs we've ever had taken.",
    name: "Priya & James",
    place: "Coastal elopement, Pembrokeshire",
  },
  {
    quote:
      "Calm, quiet, completely unflappable when the rain came. The grey-sky pictures turned out to be our favourites of all.",
    name: "Eleanor & Sam",
    place: "Glasshouse wedding, Kent",
  },
];

export const services = [
  {
    name: "The Elopement",
    price: "from £1,450",
    summary: "For the two of you and the people who matter most.",
    includes: [
      "Up to 6 hours of coverage",
      "One photographer",
      "120+ edited photographs",
      "Private online gallery",
      "Print release",
    ],
  },
  {
    name: "The Whole Day",
    price: "from £2,600",
    summary: "Prep to last dance — the full, unhurried story.",
    includes: [
      "10 hours of coverage",
      "Two photographers",
      "500+ edited photographs",
      "Pre-wedding planning call",
      "Private online gallery",
      "Fine-art print release",
    ],
    featured: true,
  },
  {
    name: "The Heirloom",
    price: "from £3,900",
    summary: "Everything, plus an album made to outlive us all.",
    includes: [
      "12 hours of coverage",
      "Two photographers",
      "700+ edited photographs",
      "Engagement session",
      "Hand-bound linen album",
      "Fine-art print release",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Say hello",
    body: "Tell me about the two of you, the date, the place. We find out if it's a fit over coffee or a call.",
  },
  {
    step: "02",
    title: "Hold the date",
    body: "A signed agreement and a small deposit, and the day is yours. I only take a handful each season.",
  },
  {
    step: "03",
    title: "The day itself",
    body: "I work quietly in the background — no shot lists, no stiff line-ups. Just the day as it actually unfolds.",
  },
  {
    step: "04",
    title: "Your gallery",
    body: "Within four weeks, a private gallery of everything — yours to keep, print, and pass on.",
  },
];
