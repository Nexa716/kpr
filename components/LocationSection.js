import Pin from "@/components/Pin";
import { BUSINESS } from "@/lib/business";

const TEXT = {
  id: { title: "Lokasi Kami", open: "Buka di Google Maps", map: "Ilustrasi peta lokasi CV. Karya Putra Ragil" },
  en: { title: "Our Location", open: "Open in Google Maps", map: "Map illustration of CV. Karya Putra Ragil's location" },
};

export default function LocationSection({ lang }) {
  const t = TEXT[lang];

  return (
    <section className="sec" id={lang === "id" ? "lokasi" : "location"}>
      <div className="wrap">
        <h2 className="mb-8 reveal">{t.title}</h2>
        <div className="loc-grid">
          <div className="loc-card reveal">
            <span className="loc-ico"><Pin /></span>
            <h3>CV. Karya Putra Ragil</h3>
            <p>{BUSINESS.region[lang]}</p>
            {BUSINESS.streetAddress && <p>{BUSINESS.streetAddress}</p>}
            {BUSINESS.openingHours[lang] && <p>{BUSINESS.openingHours[lang]}</p>}
            <a className="btn btn-cu" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">{t.open}</a>
          </div>
          <div className="loc-map reveal">
            {/* the HTML comment marks where the Google Maps iframe goes later */}
            <div dangerouslySetInnerHTML={{ __html: "<!-- GANTI PANEL INI dengan <iframe> Google Maps -->" }} />
            <span className="loc-pin" role="img" aria-label={t.map}><Pin /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
