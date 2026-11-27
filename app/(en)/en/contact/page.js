import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact & Address | CV. Karya Putra Ragil Madiun",
  description: "Contact CV. Karya Putra Ragil at Jl. Raya Blimbing – Tileng, Dagangan, Madiun, East Java. WhatsApp +62 851 5677 8896. Open daily 07:00–16:00 (GMT+7).",
  ogTitle: "Contact & Address | CV. Karya Putra Ragil Madiun",
  ogDescription: "Contact CV. Karya Putra Ragil at Jl. Raya Blimbing – Tileng, Dagangan, Madiun, East Java. WhatsApp +62 851 5677 8896. Open daily 07:00–16:00 (GMT+7).",
  locale: "en_US",
  path: "/en/contact",
  alternates: { id: "/kontak", en: "/en/contact", "x-default": "/kontak" },
});

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "inLanguage": "en",
  "name": "Contact | CV. Karya Putra Ragil – Madiun, East Java, Indonesia"
};

export default function ContactEnPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", 5)} />
      <JsonLd data={schema} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt="" loading="eager" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Contact</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Tell us what you need. "}
              <em>We respond</em>
              {" promptly."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">For projects, material orders or partnership discussions, our team is ready to help.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 reveal">
              <dl className="legal" style={{ "--x": "0" }}>
                <div>
                  <dt>Office address</dt>
                  <dd>Jl. Raya Blimbing – Tileng, Tileng, Dagangan District, Madiun Regency, East Java 63174, Indonesia</dd>
                </div>
                <div>
                  <dt>Opening hours</dt>
                  <dd>Daily, 07:00–16:00 (GMT+7)</dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a className="cu" href="https://wa.me/6285156778896">+62 851 5677 8896</a>
                    <br />
                    <a className="cu" href="https://wa.me/4917694859097">+49 176 94859097</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <span className="ph" data-nosnippet="">official email address</span>
                  </dd>
                </div>
              </dl>
              <a href="https://wa.me/6285156778896?text=Hello%2C%20I%20would%20like%20to%20talk%20with%20Karya%20Putra%20Ragil." className="btn btn-cu mt-10">Chat on WhatsApp →</a>
            </div>
            <div className="lg:col-span-6 reveal border hair overflow-hidden" style={{ minHeight: "380px" }}>
              <iframe title="Map" src="https://www.google.com/maps?q=Tileng,+Dagangan,+Madiun&output=embed" loading="lazy" style={{ width: "100%", height: "100%", minHeight: "380px", border: "0", filter: "grayscale(1) invert(.92) contrast(.85)" }} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
