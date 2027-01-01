import { textFor } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/site";

// [anchor on the business units page, name, description, photo id]
export const UNITS = {
  id: [
    ["konstruksi", "Konstruksi & Sipil", "Dari perencanaan hingga serah terima: bangunan gedung, rumah, dan pekerjaan sipil untuk instansi pemerintah, swasta, maupun perorangan.", "235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg"],
    ["fabrikasi", "Pengelasan & Fabrikasi Logam", "Rangka baja, kanopi, pagar, dan produk logam atau aluminium, dikerjakan presisi sesuai gambar dan kebutuhan Anda.", "aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg"],
    ["mekanikal-elektrikal", "Mekanikal & Elektrikal", "Instalasi, perawatan, dan perbaikan sistem mekanikal-elektrikal untuk gedung dan industri, supaya operasional tetap berjalan.", "f029f0c7-9a69-4392-bcbe-ce5308011fa2.png"],
    ["toko-bangunan", "Perdagangan, Supplier & Sewa Alat", "Material bangunan untuk proyek besar maupun kebutuhan sehari-hari, serta persewaan alat bangunan.", "2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg"],
    ["fnb", "Food & Beverage", "Payung usaha untuk warung serta toko makanan dan minuman.", "7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg"],
    ["travel", "Tour & Travel", "Layanan perjalanan wisata.", "proyek/foto-33.jpg"],
    ["rental", "Rental & Carter", "Layanan rental dan carter.", "proyek/foto-31.jpg"],
  ],
  en: [
    ["construction", "Construction & Civil", "From planning to handover: buildings, homes, and civil works for government, private, and individual clients.", "235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg"],
    ["fabrication", "Welding & Metal Fabrication", "Steel frames, canopies, fences, and metal or aluminium products, built precisely to your drawings and needs.", "aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg"],
    ["mechanical-electrical", "Mechanical & Electrical", "Installation, maintenance, and repair of mechanical and electrical systems for buildings and industry, keeping operations running.", "f029f0c7-9a69-4392-bcbe-ce5308011fa2.png"],
    ["supply", "Trading, Supplier & Equipment Rental", "Building materials for large projects and everyday needs, plus construction equipment rental.", "2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg"],
    ["food-beverage", "Food & Beverage", "The umbrella for our food and beverage stalls and shops.", "7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg"],
    ["travel", "Tour & Travel", "Tour and travel services.", "proyek/foto-33.jpg"],
    ["rental", "Rental & Charter", "Rental and charter services.", "proyek/foto-31.jpg"],
  ],
};

// Same order as UNITS.
const ALT = {
  id: ["Kanopi dan pagar putih terpasang di rumah tinggal", "Pagar besi custom dengan ornamen gunungan wayang", "Pekerja mengelas struktur baja di proyek konstruksi saat senja", "Mesin molen dan perancah oranye untuk persewaan alat bangunan", "Interior ruang usaha kuliner dengan meja kayu dan lampu gantung", "Ilustrasi armada tour dan travel", "Ilustrasi kendaraan rental dan carter"],
  en: ["Canopy and white gate installed on a house", "Custom steel gate with wayang gunungan ornaments", "Workers welding a steel structure on a construction site at dusk", "Orange concrete mixer and scaffolding frames for equipment rental", "Dining space with wooden tables and pendant lamps", "Illustration of a tour and travel fleet", "Illustration of a rental and charter vehicle"],
};

export default function UnitShowcase({ lang }) {
  // other languages reuse the English anchors and photos with their own wording
  const extra = textFor(lang).showcase;
  const units = UNITS[lang] ?? UNITS.en.map(([anchor, , , photo], i) => [anchor, extra[i][0], extra[i][1], photo]);
  const alts = ALT[lang] ?? extra.map((row) => row[2]);
  return (
    <div className="ushow">
      {units.map(([anchor, name, text, photo], i) => (
        <Link key={anchor} href={`${ROUTES[lang][2]}#${anchor}`} className="utile">
          <Image src={`/images/${photo}`} alt={alts[i]} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 66vw" />
          <span className="utile-top">
            <span>{`0${i + 1}`}</span>
            <span className="utile-badge">{textFor(lang).ui.operating}</span>
          </span>
          <span className="utile-body">
            <h3>{name}</h3>
            <p>{text}</p>
            <span className="utile-more">{textFor(lang).ui.details} →</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
