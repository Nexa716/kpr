import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Portofolio Proyek | CV. Karya Putra Ragil Madiun",
  description: "Portofolio pekerjaan CV. Karya Putra Ragil: fabrikasi logam, kanopi, pagar ornamen, interior komersial, dan sewa alat konstruksi.",
  ogTitle: "Portofolio Proyek | CV. Karya Putra Ragil Madiun",
  ogDescription: "Portofolio pekerjaan CV. Karya Putra Ragil: fabrikasi logam, kanopi, pagar ornamen, interior komersial, dan sewa alat konstruksi.",
  locale: "id_ID",
  path: "/proyek",
  alternates: { id: "/proyek", en: "/en/projects", "x-default": "/proyek" },
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 3)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Rangka pagar besi tinggi dengan latar langit dan pohon kelapa" loading="eager" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Proyek</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Pekerjaan kami, "}
              <em>apa adanya.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Dokumentasi dari pekerjaan tim kami di lapangan dan di workshop.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="mb-12 reveal">
              <p className="mute text-sm">
                {"Studi kasus proyek besar beserta nama klien: "}
                <span className="ph" data-nosnippet="">menunggu data dari perusahaan</span>
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Kanopi dan pagar putih terpasang di rumah tinggal" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>{"Kanopi & pagar hunian"}</span>
                  <span className="mute">Fabrikasi</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Pagar besi custom dengan ornamen gunungan wayang" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Pagar ornamen motif wayang</span>
                  <span className="mute">Fabrikasi</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Interior ruang usaha kuliner dengan meja kayu dan lampu gantung" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Interior ruang komersial</span>
                  <span className="mute">Konstruksi</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Rangka pagar besi tinggi dengan latar langit dan pohon kelapa" loading="lazy" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Pagar besi custom</span>
                  <span className="mute">Fabrikasi</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt="Pagar besi hunian hitam dengan hiasan emas dan pilar batu" loading="lazy" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Pagar hunian</span>
                  <span className="mute">Fabrikasi</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg" alt="Mesin molen dan perancah oranye untuk persewaan alat bangunan" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Armada sewa alat</span>
                  <span className="mute">Sewa alat</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Rangka dan besi hollow di workshop fabrikasi logam" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Workshop produksi</span>
                  <span className="mute">Workshop</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Lokasi · tahun</span>
                </p>
              </figure>
            </div>
          </div>
        </section>
        <CtaSection lang="id" />
      </main>
    </>
  );
}
