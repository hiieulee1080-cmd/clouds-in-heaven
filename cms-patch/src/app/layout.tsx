import type { Metadata, Viewport } from "next";
import "./globals.css"; import "./home.css"; import "./inner.css"; import "./cms.css"; import "./redesign.css";
import { SiteProvider } from "@/components/site-provider";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { brand, contact } from "@/lib/content";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { PianoMusicControl } from "@/components/piano-music-control";
import { CmsPublicContent } from "@/components/cms-public-content";
import { IntroVeil, ScrollProgress } from "@/components/page-chrome";
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"https://clouds-in-heaven-web-production.up.railway.app";
export const metadata:Metadata={metadataBase:new URL(siteUrl),verification:{google:"tkjYYGrUT84S2M_dyLAtIZeB9jPt7qbDBbzZB-F4vdE"},title:{default:"CLOUDS IN HEAVEN — Independent Fragrance Project",template:"%s — CLOUDS IN HEAVEN"},description:"CLOUDS IN HEAVEN — an independent fragrance project. Discover CHIAROSCURO: Cold Light. Soft Petals. Dark Velvet.",openGraph:{type:"website",siteName:brand.name,title:"CLOUDS IN HEAVEN — CHIAROSCURO",description:"Cold Light. Soft Petals. Dark Velvet.",images:["/chiaro/02-couture-presence.webp"]},robots:process.env.NEXT_PUBLIC_ALLOW_INDEXING==="true"?{index:true,follow:true}:{index:false,follow:false}};
export const viewport:Viewport={width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#efede7"};
const bootScript="(function(){var d=document.documentElement;try{var m=window.matchMedia('(prefers-reduced-motion: no-preference)').matches;d.setAttribute('data-motion',m?'on':'off');d.setAttribute('data-intro','done')}catch(e){d.setAttribute('data-motion','off')}})();";
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:bootScript}}/></head><body><a className="skip-link" href="#main-content">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Brand",name:brand.name,description:brand.introduction.en,url:siteUrl,sameAs:[contact.facebook]})}}}/><SiteProvider><AnalyticsTracker/><CmsPublicContent/><IntroVeil/><ScrollProgress/><SiteHeader/><main id="main-content">{children}</main><SiteFooter/><PianoMusicControl/></SiteProvider></body></html>}
