import { textFor } from "@/lib/i18n";

// Order matters: index N in `id` and index N in `en` are the same page in two languages.
export const LANGS = ["id", "en", "de", "zh"];

// Indonesian has its own slugs at the root; every other language is /<code> plus the English slug.
const SLUGS = ["", "/about", "/business-units", "/projects", "/investors", "/partner", "/contact"];
export const ROUTES = {
  id: ["/", "/tentang", "/unit-usaha", "/proyek", "/investor", "/member", "/kontak"],
  ...Object.fromEntries(LANGS.slice(1).map((lang) => [lang, SLUGS.map((slug) => `/${lang}${slug}`)])),
};

export function alternatePath(pathname, targetLang) {
  const index = Math.max(...LANGS.map((lang) => ROUTES[lang].indexOf(pathname)));
  return ROUTES[targetLang][Math.max(index, 0)];
}

// Index of the contact page in ROUTES.
export const CONTACT = 6;

export const WHATSAPP_URL = "https://wa.me/6285156778896";

export const COPY = {
  de: textFor("de").site,
  zh: textFor("zh").site,
  id: {
    nav: ["Beranda", "Tentang", "Unit Usaha", "Proyek", "Investor", "Membership", "Kontak"],
    contactButton: "Hubungi Kami",
    footerAbout: "Grup usaha multi-sektor dari Madiun, Jawa Timur. Berdiri sejak 19 September 2015.",
    footerNav: "Navigasi",
    footerContact: "Kontak",
    cta: {
      kicker: "KEMITRAAN",
      title: ["Mari ", "bertumbuh", " bersama."],
      body: "Kami terbuka untuk peluang kolaborasi dan kemitraan jangka panjang dalam pengembangan unit usaha yang berkelanjutan.",
      button: "Hubungi kami",
      note: "Silakan hubungi kami lewat WhatsApp.",
    },
  },
  en: {
    nav: ["Home", "About", "Business Units", "Projects", "Investors", "Membership", "Contact"],
    contactButton: "Contact Us",
    footerAbout: "A multi-sector business group based in Madiun, East Java, Indonesia. Established 19 September 2015.",
    footerNav: "Navigate",
    footerContact: "Contact",
    cta: {
      kicker: "PARTNERSHIP",
      title: ["Let's ", "grow", " together."],
      body: "We are open to long-term collaboration and partnership opportunities in developing sustainable business units.",
      button: "Contact us",
      note: "Feel free to message us on WhatsApp.",
    },
  },
};
