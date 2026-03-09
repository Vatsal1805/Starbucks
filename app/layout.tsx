import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Starbucks Senses | Luxury Fragrance Collection",
  description:
    "The world's first luxury fragrance inspired by the art of coffee. Three signatures — Espresso Noir, Vanilla Cloud, Matcha Bloom. Limited to 10,000 bottles worldwide.",
  keywords:
    "Starbucks perfume, luxury fragrance, coffee perfume, limited edition, Espresso Noir, Vanilla Cloud, Matcha Bloom",
  openGraph: {
    title: "Starbucks Senses",
    description: "Bottled. Brewed. Worn.",
    images: ["https://i.ibb.co/ZpZ7vN16/hero-bottle.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable}`}
    >
      <body className="font-body bg-midnight text-parchment overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
