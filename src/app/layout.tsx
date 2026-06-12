import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unitymike.com"),
  title: {
    default: "UnityMike — Cinematic Wedding Photography",
    template: "%s · UnityMike",
  },
  description:
    "Quiet, cinematic wedding photography for couples who would rather live the day than perform it. Based in the South West, available worldwide.",
  keywords: [
    "wedding photographer",
    "cinematic wedding photography",
    "documentary wedding",
    "elopement photographer",
    "UnityMike",
  ],
  openGraph: {
    title: "UnityMike — Cinematic Wedding Photography",
    description:
      "Quiet, cinematic wedding photography for couples who would rather live the day than perform it.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable}`}>
      <body className="grain min-h-screen antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
