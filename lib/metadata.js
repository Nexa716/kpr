import { SITE_URL } from "@/lib/seo";

// 1200x630 JPEG kept small on purpose: chat apps skip previews for heavy images.
const OG_IMAGE = { url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "CV. Karya Putra Ragil, Madiun" };

// Set GOOGLE_SITE_VERIFICATION in the hosting dashboard to verify the site in Search Console.
const verification = process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined;

export function pageMetadata({ title, description, ogTitle, ogDescription, locale, path, alternates }) {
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
      alternateLocale: locale === "id_ID" ? "en_US" : "id_ID",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: [OG_IMAGE.url] },
    // let search features show full text snippets and large image previews
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    verification,
  };
}
