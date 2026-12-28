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
    alt: ["Pagar besi custom dengan ornamen gunungan wayang", "Rangka dan besi hollow di workshop fabrikasi logam"],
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
    alt: ["Custom steel gate with wayang gunungan ornaments", "Steel frames and hollow sections in a metal fabrication workshop"],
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
            <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt={t.alt[0]} width={1024} height={768} sizes="(max-width: 767px) 60vw, 30vw" />
            <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt={t.alt[1]} width={2560} height={1438} sizes="(max-width: 767px) 60vw, 30vw" />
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
