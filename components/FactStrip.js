// Static trust strip under the hero (tablet and desktop; phones already have the facts inside the hero).
// Every value comes from the site's own content.
const FACTS = {
  id: [
    ["Berdiri di Madiun", "Sejak 2015"],
    ["Bidang usaha berjalan", "7 unit beroperasi"],
    ["Nomor Induk Berusaha", "1239000211793"],
    ["Klien yang dilayani", "Pemerintah, swasta & perorangan"],
  ],
  en: [
    ["Established in Madiun", "Since 2015"],
    ["Business lines running", "7 operating units"],
    ["Business ID number (NIB)", "1239000211793"],
    ["Clients we work for", "Government, private & individual"],
  ],
};

export default function FactStrip({ lang }) {
  return (
    <div className="factstrip">
      <dl className="wrap">
        {FACTS[lang].map(([label, value]) => (
          <div key={label} className="reveal">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
