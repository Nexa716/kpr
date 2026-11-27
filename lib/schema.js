import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { COPY, ROUTES } from "@/lib/site";

// Structured data must only state what visitors can also read on the site.
const ORG_ID = `${SITE_URL}/#organization`;

const DESCRIPTION = {
  id: "Grup usaha di Madiun, Jawa Timur, sejak 2015: konstruksi, pengelasan dan fabrikasi logam, mekanikal elektrikal, perdagangan material, dan sewa alat.",
  en: "Business group in Madiun, East Java, since 2015: construction, welding and metal fabrication, mechanical and electrical, material trading and equipment rental.",
};

// Only the units marked as active on the site.
const SERVICES = {
  id: ["Konstruksi & Sipil", "Pengelasan & Fabrikasi Logam", "Mekanikal & Elektrikal", "Perdagangan, Supplier & Sewa Alat"],
  en: ["Construction & Civil Works", "Welding & Metal Fabrication", "Mechanical & Electrical", "Trading, Supply & Equipment Rental"],
};

export function siteGraph(lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GeneralContractor",
        "@id": ORG_ID,
        name: "CV. Karya Putra Ragil",
        alternateName: ["Karya Putra Ragil", "Karya Putra Ragil Group"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo-full.png`,
        image: `${SITE_URL}/images/og-cover.jpg`,
        description: DESCRIPTION[lang],
        foundingDate: "2015-09-19",
        telephone: "+62-851-5677-8896",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Raya Blimbing – Tileng, Tileng",
          addressLocality: "Dagangan, Kabupaten Madiun",
          addressRegion: "Jawa Timur",
          postalCode: "63174",
          addressCountry: "ID",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "07:00",
          closes: "16:00",
        },
        areaServed: "ID",
        identifier: { "@type": "PropertyValue", name: "NIB", value: "1239000211793" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: COPY[lang].nav[2],
          itemListElement: SERVICES[lang].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "CV. Karya Putra Ragil",
        inLanguage: ["id", "en"],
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
