import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Anton, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { site, nav } from "@/content/copy";
import { services } from "@/content/services";
import { motionBootScript } from "@/lib/useReducedMotion";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { Preloader } from "@/components/ui/Preloader";
import { Hud } from "@/components/ui/Hud";

const interTight = Inter_Tight({ subsets: ["latin"], display: "swap", variable: "--font-inter-tight" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-instrument-serif" });
const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-anton" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "JASPA Creative | Digital marketing agency for small UK brands", template: "%s | JASPA Creative" },
  description: site.description,
  openGraph: { type: "website", locale: site.locale, siteName: site.name },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url, email: site.email, logo: `${site.url}/icon.svg` },
    { "@type": "ProfessionalService", "@id": `${site.url}/#service`, name: site.name, url: site.url, email: site.email,
      areaServed: { "@type": "Country", name: "United Kingdom" }, address: { "@type": "PostalAddress", addressCountry: "GB" },
      parentOrganization: { "@id": `${site.url}/#org` },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.summary } })) } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${interTight.variable} ${instrument.variable} ${anton.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{nav.skip}</a>
        <MotionProvider>
          <Preloader />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <Hud />
        </MotionProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
