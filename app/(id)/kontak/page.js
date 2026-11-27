import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kontak & Alamat | CV. Karya Putra Ragil Madiun",
  description: "Hubungi CV. Karya Putra Ragil di Jl. Raya Blimbing – Tileng, Dagangan, Madiun. WhatsApp +62 851 5677 8896. Buka setiap hari 07.00–16.00 WIB.",
  ogTitle: "Kontak & Alamat | CV. Karya Putra Ragil Madiun",
  ogDescription: "Hubungi CV. Karya Putra Ragil di Jl. Raya Blimbing – Tileng, Dagangan, Madiun. WhatsApp +62 851 5677 8896. Buka setiap hari 07.00–16.00 WIB.",
  locale: "id_ID",
  path: "/kontak",
  alternates: { id: "/kontak", en: "/en/contact", "x-default": "/kontak" },
});

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "inLanguage": "id",
  "name": "Kontak | CV. Karya Putra Ragil – Madiun, Jawa Timur"
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 5)} />
      <JsonLd data={schema} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt="" loading="eager" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Kontak</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Ceritakan kebutuhan Anda. "}
              <em>Kami tanggapi</em>
              {" secepatnya."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Untuk proyek, pembelian material, atau diskusi kemitraan, tim kami siap membantu.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 reveal">
              <dl className="legal" style={{ "--x": "0" }}>
                <div>
                  <dt>Alamat kantor</dt>
                  <dd>Jl. Raya Blimbing – Tileng, Tileng, Kec. Dagangan, Kabupaten Madiun, Jawa Timur 63174, Indonesia</dd>
                </div>
                <div>
                  <dt>Jam operasional</dt>
                  <dd>Setiap hari, 07.00–16.00 WIB</dd>
                </div>
                <div>
                  <dt>WhatsApp admin</dt>
                  <dd>
                    <a className="cu" href="https://wa.me/6285156778896">+62 851 5677 8896</a>
                    <br />
                    <a className="cu" href="https://wa.me/4917694859097">+49 176 94859097</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <span className="ph" data-nosnippet="">alamat email resmi</span>
                  </dd>
                </div>
              </dl>
              <a href="https://wa.me/6285156778896?text=Halo%2C%20saya%20ingin%20berdiskusi%20dengan%20Karya%20Putra%20Ragil." className="btn btn-cu mt-10">Chat via WhatsApp →</a>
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
