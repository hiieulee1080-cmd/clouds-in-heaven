import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./home.css";
import "./inner.css";
import "./cms.css";
import { SiteProvider } from "@/components/site-provider";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { brand, contact } from "@/lib/content";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { PianoMusicControl } from "@/components/piano-music-control";
import { CmsPublicContent } from "@/components/cms-public-content";
import { IntroVeil, ScrollProgress } from "@/components/page-chrome";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://clouds-in-heaven-web-production.up.railway.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: "tkjYYGrUT84S2M_dyLAtIZeB9jPt7qbDBbzZB-F4vdE" },
  title: { default: "CLOUDS IN HEAVEN — Fragrance Studies", template: "%s — CLOUDS IN HEAVEN" },
  description: "CLOUDS IN HEAVEN is an independent fragrance project in development in 2027, exploring nature, materials and the quiet language of memory.",
  applicationName: brand.name,
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: brand.name + " — Fragrance Studies",
    description: "Discover original fragrance studies by CLOUDS IN HEAVEN, currently in development.",
    images: [{ url: "/images/lumea-stone-still-life.webp", width: 1672, height: 941, alt: "A glass perfume bottle with a jade-green cap on pale stone, beside white blossoms" }],
  },
  twitter: { card: "summary_large_image", title: brand.name + " — Fragrance Studies", images: ["/images/lumea-stone-still-life.webp"] },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ece8dc", width: "device-width", initialScale: 1, viewportFit: "cover" };

const bootScript = "(function(){var d=document.documentElement;try{var m=window.matchMedia('(prefers-reduced-motion: no-preference)').matches;d.setAttribute('data-motion',m?'on':'off');if(!m||location.pathname!=='/'||sessionStorage.getItem('cih-intro')==='1'){d.setAttribute('data-intro','done')}else{sessionStorage.setItem('cih-intro','1')}}catch(e){}})();";
const preloadFonts = ["nsd-latin", "nsd-vietnamese", "hanken-latin", "hanken-vietnamese"];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {preloadFonts.map((name) => <link key={name} rel="preload" href={"/fonts/" + name + ".woff2"} as="font" type="font/woff2" crossOrigin="anonymous" />)}
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Brand", name: brand.name, description: brand.introduction.en, url: siteUrl, sameAs: [contact.facebook] }) }} />
        <SiteProvider>
          <AnalyticsTracker />
          <CmsPublicContent />
          <IntroVeil />
          <ScrollProgress />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <PianoMusicControl />
        </SiteProvider>
      </body>
    </html>
  );
}
