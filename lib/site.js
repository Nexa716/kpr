// Order matters: index N in `id` and index N in `en` are the same page in two languages.
export const ROUTES = {
  id: ["/", "/tentang", "/unit-usaha", "/proyek", "/investor", "/member", "/kontak"],
  en: ["/en", "/en/about", "/en/business-units", "/en/projects", "/en/investors", "/en/partner", "/en/contact"],
};

export function alternatePath(pathname, targetLang) {
  const index = Math.max(ROUTES.id.indexOf(pathname), ROUTES.en.indexOf(pathname));
  return ROUTES[targetLang][Math.max(index, 0)];
}

// Index of the contact page in ROUTES.
export const CONTACT = 6;

export const WHATSAPP_URL = "https://wa.me/6285156778896";

export const COPY = {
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
