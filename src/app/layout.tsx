import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import MouseFollower from "@/components/fx/MouseFollower";
import { COMPANY } from "@/lib/data";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

const siteUrl = "https://speckdec.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${COMPANY.name}, ${COMPANY.tagline}`,
    template: `%s, ${COMPANY.short}`,
  },
  description:
    "Speckdec Constructions Co. Ltd is a leading Nigerian construction, engineering and infrastructure company delivering commercial, residential, industrial and civil projects with precision, safety and reliability.",
  keywords: [
    "construction company Nigeria",
    "civil engineering",
    "infrastructure development",
    "commercial construction",
    "Speckdec Constructions",
    "Bayelsa construction",
    "bridge construction Nigeria",
  ],
  authors: [{ name: COMPANY.name }],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name}, ${COMPANY.tagline}`,
    description:
      "Leading Nigerian construction, engineering and infrastructure company. Precision. Safety. Reliability.",
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY.name,
    description: COMPANY.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0e11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: COMPANY.name,
    url: siteUrl,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    foundingDate: String(COMPANY.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.line1,
      addressLocality: "Yenagoa",
      addressRegion: "Bayelsa",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.address.lat,
      longitude: COMPANY.address.lng,
    },
  };

  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-charcoal text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Preloader />
        <MouseFollower />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
