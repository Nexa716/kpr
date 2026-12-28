import { textFor } from "@/lib/i18n";
// Business details shown on the site, as confirmed by the client. Empty fields are hidden.
export const BUSINESS = {
  mapsUrl: "https://maps.app.goo.gl/itNipFKJ63NeN22Q7?g_st=iw",
  region: { de: textFor("de").region, zh: textFor("zh").region, id: "Kabupaten Madiun, Jawa Timur", en: "Madiun Regency, East Java" },
  shortLocation: { de: textFor("de").shortLocation, zh: textFor("zh").shortLocation, id: "Madiun, Jawa Timur", en: "Madiun, East Java" },
  streetAddress: "Desa Tileng RT 001/RW 001, Kecamatan Dagangan, Kabupaten Madiun, Jawa Timur 63172",
  postalCode: "63172",
  email: "cvkaryaputraragilofficial1@gmail.com",
  instagram: "karya_putra_ragil",
  // one line per row on screen
  openingHours: {
    de: textFor("de").openingHours,
    zh: textFor("zh").openingHours,
    id: "Senin – Kamis | 08.00 – 17.00 WIB\nJumat – Sabtu | 08.00 – 16.00 WIB\nMinggu & Libur Nasional | Tutup",
    en: "Mon – Thu | 08:00 – 17:00 WIB\nFri – Sat | 08:00 – 16:00 WIB\nSundays & national holidays | Closed",
  },
  // WhatsApp numbers as digits only, [number, label shown]
  serviceAdmins: [
    ["6285156778896", "+62 851-5677-8896"],
    ["6281217366117", "+62 812-1736-6117"],
    ["6281216374035", "+62 812-1637-4035"],
    ["6285884770148", "+62 858-8477-0148"],
  ],
  // investor and membership registrations go to these two only, so the client can screen them
  registrationAdmins: [
    ["6285156778896", "+62 851-5677-8896"],
    ["4917694859097", "+49 176 94859097"],
  ],
};
