import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsentAndAnalytics } from "@/components/cookie-consent";
import { JsonLd } from "@/components/json-ld";
import { Analytics } from "@vercel/analytics/next";

// Fonts are self-hosted from @fontsource (no requests to Google at runtime).
const newsreader = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2",
  variable: "--font-newsreader",
  weight: "200 800",
  display: "swap",
});

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Strategy. Execution. Impact.`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0b1f3a", width: "device-width", initialScale: 1 };

const organisationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/impact-wordmark-navy.svg`,
  areaServed: site.markets.map((name) => ({ "@type": "Country", name })),
  address: { "@type": "PostalAddress", addressLocality: "Manama", addressCountry: "BH" },
  location: site.offices.map((o) => ({
    "@type": "Place",
    name: `${site.name}, ${o.city}`,
    address: { "@type": "PostalAddress", addressLocality: o.city, addressCountry: o.countryCode },
  })),
  founder: { "@type": "Person", name: "Hesham Salama" },
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.contact.linkedin ? { sameAs: [site.contact.linkedin] } : {}),
  knowsAbout: ["Strategy execution", "CEO and board advisory", "Business transformation", "Organisational excellence", "Saudi market entry", "Leadership and culture"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.locale} dir={site.direction} className={`${newsreader.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-[2px] bg-navy px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter />
        <ConsentAndAnalytics />
        <JsonLd data={organisationLd} />
        <Analytics />
      </body>
    </html>
  );
}
