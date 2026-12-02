import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Nav from "@/components/Nav";
import ScrollFx from "@/components/ScrollFx";
import { site, waLink } from "@/config/site";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets:["latin"], weight:["300","400","500"], variable:"--serif" });
const sans = Manrope({ subsets:["latin"], variable:"--sans" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Co&Watches | Orologi di lusso", template: "%s | Co&Watches" },
  description: "Compravendita e permuta di orologi di lusso. Una selezione esclusiva per chi riconosce il valore del tempo.",
  openGraph: { siteName: "Co&Watches", type: "website", locale: "it_IT" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="it" className={`${serif.variable} ${sans.variable}`}><body>
    <Nav/><ScrollFx/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Store",name:site.name,url:site.url,...(site.email?{email:site.email}:{}),...(site.phone?{telephone:site.phone}:{}),...(site.instagram?{sameAs:[`https://instagram.com/${site.instagram}`]}:{})})}}/>
    <main>{children}</main>
    <footer><span className="logo">Co<i>&amp;</i>Watches</span>
      <small>© {new Date().getFullYear()} Co&amp;Watches. Marchi citati di proprietà dei rispettivi titolari; nessuna affiliazione.</small></footer>
    <a className="wa" href={waLink("Buongiorno, vorrei informazioni.")} aria-label="Scrivici su WhatsApp">WhatsApp</a>
  </body></html>);
}
