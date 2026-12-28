import { textFor } from "@/lib/i18n";
import Link from "next/link";
// Trust strip in the phone hero. Every figure comes from the site's own content:
// founding year, the seven operating units, and the business being legally registered.
const FACTS = {
  id: [["2015", "Berdiri sejak"], ["7", "Unit beroperasi"], ["Resmi", "Legalitas terdaftar", "/investor#legalitas"]],
  en: [["2015", "Established"], ["7", "Operating units"], ["Legal", "Registered business", "/en/investors#legalitas"]],
};

export default function HeroFacts({ lang }) {
  return (
    <dl className="hero-facts reveal">
      {(FACTS[lang] ?? textFor(lang).heroFacts).map(([value, label, href]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{href ? <Link href={href}>{value} →</Link> : value}</dd>
        </div>
      ))}
    </dl>
  );
}
