import { BUSINESS } from "@/lib/business";

export default function Hours({ lang, className }) {
  return (
    <dl className={className}>
      {BUSINESS.openingHours[lang].split("\n").map((row) => {
        const [days, hours] = row.split(" | ");
        return (
          <div key={days}>
            <dt>{days}</dt>
            <dd>{hours}</dd>
          </div>
        );
      })}
    </dl>
  );
}
