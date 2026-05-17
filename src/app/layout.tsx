import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alkotaworx.com"),
  title: {
    default: "AlkotaWorx | Bespoke Custom Van Conversions — Chesterfield, UK",
    template: "%s | AlkotaWorx",
  },
  description:
    "AlkotaWorx hand-crafts expedition-grade campervans and overland custom van conversions in Chesterfield, Derbyshire. Mercedes Sprinter, Ford Transit, and VW Crafter. Fewer than 12 builds per year.",
  keywords: [
    "van conversion UK",
    "bespoke van conversion",
    "luxury campervan conversion",
    "expedition van build",
    "Mercedes Sprinter conversion UK",
    "custom campervan Derbyshire",
    "AlkotaWorx",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "AlkotaWorx",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.alkotaworx.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-obsidian text-chalk">
        {/* Grain Noise Overlay */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          className="grain-overlay"
        >
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.03 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>

        {/* Global Providers & Interactive Elements */}
        <LenisProvider>
          <CustomCursor />
          <Header />
          <main className="min-h-screen relative pt-[88px] z-10">
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
