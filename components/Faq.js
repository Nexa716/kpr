import JsonLd from "@/components/JsonLd";
import { FAQ } from "@/lib/faq";

export default function Faq({ page, lang, className = "sec" }) {
  const { kicker, title, items } = FAQ[page][lang];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };

  return (
    <section className={className}>
      <JsonLd data={schema} />
      <div className="wrap max-w-4xl">
        <p className={title ? "kicker ukick reveal" : "kicker ukick mb-8 reveal"}>{kicker}</p>
        {title && <h2 className="mt-5 mb-8 reveal">{title}</h2>}
        {items.map(([question, answer]) => (
          <details key={question} className="border-t hair py-6">
            <summary className="flex justify-between gap-6 disp text-lg">
              {question}
              <span className="pm cu">+</span>
            </summary>
            <p className="mute mt-4 max-w-3xl">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
