// Trust strip in the phone hero. Every figure comes from the site's own content:
// founding year, the seven operating units, and the registered business number (NIB).
const FACTS = {
  id: [["2015", "Berdiri sejak"], ["7", "Unit beroperasi"], ["NIB", "Terdaftar resmi"]],
  en: [["2015", "Established"], ["7", "Operating units"], ["NIB", "Registered business"]],
};

export default function HeroFacts({ lang }) {
  return (
    <dl className="hero-facts reveal">
      {FACTS[lang].map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
