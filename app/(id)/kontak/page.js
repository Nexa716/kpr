import Image from "next/image";
import LocationSection from "@/components/LocationSection";
import ContactDetails from "@/components/ContactDetails";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kontak & Alamat | CV. Karya Putra Ragil Madiun",
  description: "Hubungi kontraktor dan fabrikasi di Madiun, Jawa Timur: CV. Karya Putra Ragil. Kirim pesan lewat WhatsApp atau buka lokasi kami di Google Maps.",
  ogTitle: "Kontak & Alamat | CV. Karya Putra Ragil Madiun",
  ogDescription: "Hubungi kontraktor dan fabrikasi di Madiun, Jawa Timur: CV. Karya Putra Ragil. Kirim pesan lewat WhatsApp atau buka lokasi kami di Google Maps.",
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
      <JsonLd data={breadcrumbSchema("id", 6)} />
      <JsonLd data={schema} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt="Pagar besi hunian hitam dengan hiasan emas dan pilar batu" loading="eager" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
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
            <div className="lg:col-span-8 reveal">
              <ContactDetails lang="id" />
              <a href="https://wa.me/6285156778896?text=Halo%2C%20saya%20ingin%20berdiskusi%20dengan%20Karya%20Putra%20Ragil." className="btn btn-cu mt-10">Chat via WhatsApp →</a>
            </div>
          </div>
        </section>
        <LocationSection lang="id" />
      </main>
    </>
  );
}
