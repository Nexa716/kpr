import { textFor } from "@/lib/i18n";
import { BUSINESS } from "@/lib/business";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { COPY, LANGS, ROUTES } from "@/lib/site";

// Structured data must only state what visitors can also read on the site.
const ORG_ID = `${SITE_URL}/#organization`;

const DESCRIPTION = {
  id: "Grup usaha di Madiun, Jawa Timur, sejak 2015: konstruksi, pengelasan dan fabrikasi logam, mekanikal elektrikal, perdagangan material, sewa alat, F&B, dan tour & travel.",
  en: "Business group in Madiun, East Java, since 2015: construction, welding and metal fabrication, mechanical and electrical, material trading, equipment rental, food & beverage, and tour & travel.",
};

// Every unit is active.
const SERVICES = {
  id: ["Konstruksi & Sipil", "Pengelasan & Fabrikasi Logam", "Mekanikal & Elektrikal", "Perdagangan, Supplier & Sewa Alat", "Food & Beverage", "Tour & Travel", "Rental & Carter"],
  en: ["Construction & Civil Works", "Welding & Metal Fabrication", "Mechanical & Electrical", "Trading, Supply & Equipment Rental", "Food & Beverage", "Tour & Travel", "Rental & Charter"],
};

export function siteGraph(lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GeneralContractor",
        "@id": ORG_ID,
        name: "CV. Karya Putra Ragil",
        alternateName: ["Karya Putra Ragil", "Karya Putra Ragil Group", "KPR"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo-full.png`,
        image: `${SITE_URL}/images/og-cover.jpg`,
        description: DESCRIPTION[lang] ?? textFor(lang).schema.description,
        foundingDate: "2015-09-19",
        address: {
          "@type": "PostalAddress",
          // regency, province and postal code have their own fields below
          streetAddress: BUSINESS.streetAddress.split(", Kabupaten")[0],
          postalCode: BUSINESS.postalCode,
          addressLocality: "Kabupaten Madiun",
          addressRegion: "Jawa Timur",
          addressCountry: "ID",
        },
        email: BUSINESS.email,
        telephone: BUSINESS.serviceAdmins[0][1],
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "17:00" },
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "08:00", closes: "16:00" },
        ],
        areaServed: "Madiun, Jawa Timur",
        hasMap: BUSINESS.mapsUrl,
        sameAs: [`https://www.instagram.com/${BUSINESS.instagram}/`],
        identifier: { "@type": "PropertyValue", name: "NIB", value: "1239000211793" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: COPY[lang].nav[2],
          itemListElement: (SERVICES[lang] ?? textFor(lang).schema.services).map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "CV. Karya Putra Ragil",
        alternateName: "Karya Putra Ragil",
        inLanguage: LANGS,
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

// Home > current page. `route` is the index into ROUTES.
export function breadcrumbSchema(lang, route) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [0, route].map((index, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: COPY[lang].nav[index],
      item: absoluteUrl(ROUTES[lang][index]),
    })),
  };
}
