// Trust strip in the phone hero. Every figure comes from the site's own content:
// founding year, the four units marked "Aktif", and the registered business number (NIB).
const FACTS = {
  id: [["2015", "Berdiri sejak"], ["4", "Unit usaha aktif"], ["NIB", "Terdaftar resmi"]],
  en: [["2015", "Established"], ["4", "Active units"], ["NIB", "Registered business"]],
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
