import { textFor } from "@/lib/i18n";
import Image from "next/image";

// Company story, wording supplied by the client.
const COPY = {
  id: {
    kicker: "CV. Karya Putra Ragil",
    lead: "Perusahaan yang didirikan 19 September 2015 dan berkantor pusat di Madiun, Jawa Timur.",
    body: [
      "Dengan perjalanan korporat yang solid dan jaringan grup yang terus bertumbuh, kami membangun pilar bisnis dalam satu ekosistem terintegrasi vertikal dan ekspansi omnichannel. Sinergi ini memungkinkan kami menghadirkan layanan terintegrasi (end-to-end execution) yang didukung oleh efisiensi biaya dan kendali mutu melalui integrasi vertikal.",
      "Saat ini, seluruh unit usaha kami telah memasuki tahap beroperasi (operational) dan fase ekspansi (expansion stage) yang ditopang oleh manajemen yang pruden dalam alokasi modal, eksekusi operasional terukur, mitigasi risiko, serta tata kelola perusahaan yang baik (good governance).",
    ],
    pillars: ["Alokasi modal yang pruden", "Eksekusi operasional terukur", "Mitigasi risiko", "Good governance"],
    closing: "Dengan rekam jejak yang teruji dan menekankan diversifikasi klien, kami berkomitmen menjaga standar legalitas terverifikasi dan 100% patuh terhadap regulasi serta tata kelola demi menciptakan pertumbuhan yang berkelanjutan dan nilai jangka panjang.",
    alt: ["Ilustrasi kawasan usaha terpadu dengan bengkel baja, gudang, kafe, dan armada kendaraan", "Gedung bertingkat dengan taman di halaman depan", "Dua pekerja menggerinda rangka besi di workshop fabrikasi logam"],
  },
  en: {
    kicker: "CV. Karya Putra Ragil",
    lead: "Established on 19 September 2015 and headquartered in Madiun, East Java.",
    body: [
      "With a solid corporate journey and a growing group network, we are building our business pillars within one vertically integrated ecosystem and omnichannel expansion. This synergy lets us deliver integrated, end-to-end execution backed by cost efficiency and quality control through vertical integration.",
      "Today all of our business units are operational and in their expansion stage, supported by prudent management of capital allocation, measured operational execution, risk mitigation and good corporate governance.",
    ],
    pillars: ["Prudent capital allocation", "Measured operational execution", "Risk mitigation", "Good governance"],
    closing: "With a proven track record and an emphasis on client diversification, we are committed to verified legal standards and 100% compliance with regulation and governance, to create sustainable growth and long-term value.",
    alt: ["Illustration of an integrated business complex with a steel workshop, warehouse, café and vehicle fleet", "Multi-storey building with a landscaped front garden", "Two workers grinding a steel frame in a metal fabrication workshop"],
  },
};

export default function AboutStory({ lang }) {
  const t = COPY[lang] ?? textFor(lang).aboutStory;

  return (
    <section className="sec">
      <div className="wrap story">
        <div className="story-head">
          <div className="reveal">
            <p className="kicker ukick">{t.kicker}</p>
            <h2 className="mt-5">{t.lead}</h2>
          </div>
          <div className="story-photos reveal">
            <Image src="/images/tentang/kompleks-usaha.jpg" alt={t.alt[0]} width={1344} height={756} sizes="(max-width: 899px) 100vw, 50vw" />
            <Image src="/images/tentang/gedung.jpg" alt={t.alt[1]} width={1200} height={1600} sizes="(max-width: 899px) 50vw, 25vw" />
            <Image src="/images/tentang/fabrikasi.jpg" alt={t.alt[2]} width={680} height={680} sizes="(max-width: 899px) 50vw, 25vw" />
          </div>
        </div>
        <div className="story-body">
          {t.body.map((text) => (
            <p key={text} className="reveal">{text}</p>
          ))}
        </div>
        <ul className="story-pillars">
          {t.pillars.map((name, i) => (
            <li key={name} className="reveal">
              <span>{`0${i + 1}`}</span>
              {name}
            </li>
          ))}
        </ul>
        <p className="story-closing reveal">{t.closing}</p>
      </div>
    </section>
  );
}
