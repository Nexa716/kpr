import { textFor } from "@/lib/i18n";
import Link from "next/link";
// Static trust strip under the hero (tablet and desktop; phones already have the facts inside the hero).
// Every value comes from the site's own content.
const FACTS = {
  id: [
    ["Berdiri di Madiun", "Sejak 2015"],
    ["Bidang usaha berjalan", "7 unit beroperasi"],
    ["Legalitas", "Terdaftar resmi", "/investor#legalitas"],
    ["Klien yang dilayani", "Pemerintah, swasta & perorangan"],
  ],
  en: [
    ["Established in Madiun", "Since 2015"],
    ["Business lines running", "7 operating units"],
    ["Legal status", "Officially registered", "/en/investors#legalitas"],
    ["Clients we work for", "Government, private & individual"],
  ],
};

export default function FactStrip({ lang }) {
  return (
    <div className="factstrip">
      <dl className="wrap">
        {(FACTS[lang] ?? textFor(lang).factStrip).map(([label, value, href]) => (
          <div key={label} className="reveal">
            <dt>{label}</dt>
            <dd>{href ? <Link href={href}>{value} →</Link> : value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
