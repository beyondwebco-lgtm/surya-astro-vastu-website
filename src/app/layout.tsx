import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4A1020",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Surya Astro Vastu | Vastu, Astrology & Numerology in Yanam",
  description:
    "Explore traditional guidance in Energy Vastu, Vedic Vastu, 16 Zones Vastu, Numerology, KP Astrology, and Palmistry with Chittoory Shanmukyeshu in Yanam – 533464. Serving since 2019.",
  keywords: [
    "Surya Astro Vastu",
    "Vastu in Yanam",
    "Energy Vastu",
    "Vedic Vastu",
    "16 Zones Vastu",
    "Numerology",
    "KP Astrology",
    "Palmistry",
    "Chittoory Shanmukyeshu",
    "Yanam 533464",
  ],
  openGraph: {
    title: "Surya Astro Vastu | Vastu, Astrology & Numerology in Yanam",
    description:
      "Personalised guidance in Energy Vastu, Vedic Vastu, 16 Zones Vastu, Numerology, KP Astrology, and Palmistry with Chittoory Shanmukyeshu. Established 2019.",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.businessName,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-ink antialiased selection:bg-gold-pale selection:text-maroon">
        {children}
      </body>
    </html>
  );
}
