import Image from "next/image";
import LocationSection from "@/components/LocationSection";
import ContactDetails from "@/components/ContactDetails";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { textFor } from "@/lib/i18n";

export default function ContactPage({ lang }) {
  const t = textFor(lang).contact;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "inLanguage": lang,
    "name": t.k1
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 6)} />
      <JsonLd data={schema} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt={t.k2} loading="eager" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{t.k3}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {t.k4}
              <em>{t.k5}</em>
              {t.k6}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">{t.k7}</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 reveal">
              <ContactDetails lang={lang} />
              <a href={t.k8} className="btn btn-cu mt-10">{t.k9}</a>
            </div>
          </div>
        </section>
        <LocationSection lang={lang} />
      </main>
    </>
  );
}
