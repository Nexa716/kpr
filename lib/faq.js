import { textFor } from "@/lib/i18n";
// Single source for every FAQ: the visible text and the structured data are both built from here,
// so they can never drift apart. Keep answers factual; update them when the business changes.
export const FAQ = {
  home: {
    de: textFor("de").faq.home,
    zh: textFor("zh").faq.home,
    id: {
      kicker: "Pertanyaan Umum",
      title: "Yang sering ditanyakan.",
      items: [
        ["Apa itu CV. Karya Putra Ragil?", "CV. Karya Putra Ragil adalah perusahaan yang didirikan pada 19 September 2015 dan berkantor pusat di Madiun, Jawa Timur. Usahanya berawal dari konstruksi serta pengelasan dan fabrikasi logam."],
        ["Unit usaha apa saja yang sudah beroperasi?", "Unit usaha kami yang sudah beroperasi meliputi konstruksi dan sipil, pengelasan dan fabrikasi logam, mekanikal dan elektrikal, perdagangan, supplier dan sewa alat, Food & Beverage, Tour & Travel, serta Rental & Carter."],
        ["Apakah bisa membuat kanopi, pagar, dan rangka baja?", "Bisa. Unit Pengelasan & Fabrikasi Logam mengerjakan rangka baja, kanopi, pagar, serta produk logam atau aluminium sesuai gambar dan kebutuhan Anda."],
        ["Siapa saja yang bisa menggunakan jasa KPR?", "Kami bekerja untuk klien pemerintah, swasta, dan perorangan."],
        ["Di mana lokasi CV. Karya Putra Ragil?", "Kantor kami di Desa Tileng RT 001/RW 001, Kecamatan Dagangan, Kabupaten Madiun, Jawa Timur 63172. Lokasinya bisa dibuka di Google Maps lewat halaman Kontak."],
        ["Bagaimana cara menghubungi kami?", "Hubungi kami lewat nomor WhatsApp admin yang terdaftar di halaman Kontak."],
      ],
    },
    en: {
      kicker: "FAQ",
      title: "Common questions.",
      items: [
        ["What is CV. Karya Putra Ragil?", "CV. Karya Putra Ragil is a company established on 19 September 2015 and headquartered in Madiun, East Java, Indonesia. It started in construction, welding and metal fabrication."],
        ["Which business units are operating?", "Our operating units cover construction and civil works, welding and metal fabrication, mechanical and electrical, trading, supply and equipment rental, Food & Beverage, Tour & Travel, and Rental & Charter."],
        ["Can you build canopies, fences and steel frames?", "Yes. The Welding & Metal Fabrication unit makes steel frames, canopies, fences, and metal or aluminium products to your drawings and requirements."],
        ["Who do you work for?", "We work for government, private-sector and individual clients."],
        ["Where is CV. Karya Putra Ragil located?", "Our office is at Desa Tileng RT 001/RW 001, Dagangan District, Madiun Regency, East Java 63172. You can open it in Google Maps from the Contact page."],
        ["How can I contact you?", "Reach us through the registered admin WhatsApp numbers listed on the Contact page."],
      ],
    },
  },
  investor: {
    de: textFor("de").faq.investor,
    zh: textFor("zh").faq.investor,
    id: {
      kicker: "Pertanyaan Umum",
      items: [
        ["Kapan perusahaan berdiri?", "CV. Karya Putra Ragil didirikan pada 19 September 2015 dan berkantor pusat di Madiun, Jawa Timur."],
        ["Apa saja bidang usahanya?", "Konstruksi dan sipil, pengelasan dan fabrikasi logam, mekanikal dan elektrikal, perdagangan, supplier, dan sewa alat, Food & Beverage, Tour & Travel, serta Rental & Carter."],
        ["Di mana lokasi perusahaan?", "Kantor pusat kami berada di Kabupaten Madiun, Jawa Timur."],
        ["Apakah dokumen perusahaan tersedia?", "Ya. Akta, SK Kemenkumham, NIB, dan company deck bisa kami kirimkan atas permintaan."],
        ["Bagaimana memulai diskusi kemitraan?", "Hubungi kami lewat WhatsApp atau halaman Kontak. Kami akan menjadwalkan pertemuan dan menyiapkan dokumen yang dibutuhkan."],
      ],
    },
    en: {
      kicker: "FAQ",
      items: [
        ["When was the company founded?", "CV. Karya Putra Ragil was established on 19 September 2015 and is headquartered in Madiun, East Java."],
        ["What does the company do?", "Construction and civil works, welding and metal fabrication, mechanical and electrical, trading, supply and equipment rental, Food & Beverage, Tour & Travel, and Rental & Charter."],
        ["Where are you located?", "Our headquarters is in Madiun Regency, East Java."],
        ["Are company documents available?", "Yes. The deed, ministry decree, NIB and company deck are available on request."],
        ["How do I start a partnership conversation?", "Reach us on WhatsApp or through the Contact page. We will set up a meeting and prepare the documents you need."],
      ],
    },
  },
};
