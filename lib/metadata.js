import { textFor } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { LANGS, ROUTES } from "@/lib/site";

const LOCALES = { id: "id_ID", en: "en_US", de: "de_DE", zh: "zh_CN" };
// Same order as ROUTES.
export const PAGE_KEYS = ["home", "about", "units", "projects", "investors", "member", "contact"];

// 1200x630 JPEG kept small on purpose: chat apps skip previews for heavy images.
const OG_IMAGE = { url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "CV. Karya Putra Ragil, Madiun" };

// Set GOOGLE_SITE_VERIFICATION in the hosting dashboard to verify the site in Search Console.
const verification = process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined;

function pageMetadata({ title, description, ogTitle, ogDescription, locale, path, alternates }) {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "CV. Karya Putra Ragil",
    alternates: { canonical: path, languages: alternates },
    openGraph: {
      type: "website",
      siteName: "CV. Karya Putra Ragil",
      url: path,
      title: ogTitle,
      description: ogDescription,
      locale,
      alternateLocale: Object.values(LOCALES).filter((other) => other !== locale),
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: [OG_IMAGE.url] },
    // let search features show full text snippets and large image previews
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    verification,
  };
}

export function routeMetadata(lang, page) {
  const i = PAGE_KEYS.indexOf(page);
  const text = page === "member" ? textFor(lang).memberMeta : textFor(lang)[page].meta;
  const alternates = Object.fromEntries(LANGS.map((code) => [code, ROUTES[code][i]]));
  return pageMetadata({ ...text, locale: LOCALES[lang], path: ROUTES[lang][i], alternates: { ...alternates, "x-default": ROUTES.id[i] } });
}
