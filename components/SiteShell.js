import "@/app/globals.css";
import "@/app/fonts.css";
import "@/app/theme.css";
import "@/app/modern.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import MobileTabBar from "@/components/MobileTabBar";
import SiteEffects from "@/components/SiteEffects";
import { siteGraph } from "@/lib/schema";

// The <html> document shared by both root layouts; only `lang` differs.
export default function SiteShell({ lang, children }) {
  return (
    <html lang={lang === "zh" ? "zh-CN" : lang} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important;filter:none!important}.hero-title .ln>span{transform:none!important}"}</style>
        </noscript>
        <JsonLd data={siteGraph(lang)} />
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
        <MobileTabBar lang={lang} />
        <SiteEffects lang={lang} />
      </body>
    </html>
  );
}
