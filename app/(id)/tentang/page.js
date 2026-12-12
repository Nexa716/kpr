import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tentang CV. Karya Putra Ragil: Profil & Legalitas",
  description: "Profil CV. Karya Putra Ragil di Madiun: berdiri 19 September 2015, visi, misi, dan legalitas usaha.",
  ogTitle: "Tentang CV. Karya Putra Ragil: Profil & Legalitas",
  ogDescription: "Profil CV. Karya Putra Ragil di Madiun: berdiri 19 September 2015, visi, misi, dan legalitas usaha.",
  locale: "id_ID",
  path: "/tentang",
  alternates: { id: "/tentang", en: "/en/about", "x-default": "/tentang" },
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 1)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Rangka dan besi hollow di workshop fabrikasi logam" loading="eager" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Tentang Kami</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Perusahaan yang dibangun "}
              <em>pelan, tertib,</em>
              {" dan bertanggung jawab."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Sejak 2015 kami tumbuh dari pekerjaan konstruksi dan fabrikasi logam menjadi grup usaha dengan beberapa bidang.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 reveal">
              <p className="text-xl ">CV. Karya Putra Ragil adalah pengembangan dari PT. Karya Putra Ragil. Kami berdiri pada 19 September 2015 dan berkantor pusat di Madiun, Jawa Timur.</p>
              <p className="mute mt-6">Kami menerima pekerjaan konstruksi dari perencanaan sampai pelaksanaan, untuk bangunan gedung maupun sipil. Tanggung jawab kami tidak berhenti saat serah terima.</p>
              <p className="mute mt-6">Kami bekerja bersama pemasok material, sub-kontraktor, perbankan, dan klien. Kemitraan ini yang memungkinkan kami terus berkembang.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 asym reveal">
              <div className="photo asym-a aspect-[4/5]">
                <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Pagar besi custom dengan ornamen gunungan wayang" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo asym-b aspect-square">
                <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Rangka dan besi hollow di workshop fabrikasi logam" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>
        <section className="light sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal">
              <p className="kicker">Visi</p>
              <p className="disp text-2xl md:text-3xl mt-6" style={{ lineHeight: "1.3" }}>Menjadi salah satu perusahaan terbaik melalui pengembangan sumber daya manusia, manajemen teknologi, dan tata kelola yang baik.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="kicker mb-4">Misi</p>
              <ul>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">01</span>
                  <span className="mute">Meningkatkan daya saing lewat pelayanan, pelatihan SDM, lingkungan kerja yang produktif, dan penerapan K3.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">02</span>
                  <span className="mute">Menyatukan pandangan manajemen dan karyawan untuk menjaga nilai perusahaan.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">03</span>
                  <span className="mute">Menerapkan prinsip kehati-hatian dan Good Corporate Governance dalam setiap keputusan.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">04</span>
                  <span className="mute">Membangun kerja sama dengan mitra di tingkat nasional dan internasional.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 reveal">
              <p className="kicker">Legalitas</p>
              <h2 className="mt-5">Terdaftar dan berizin resmi.</h2>
            </div>
            <dl className="legal lg:col-span-8 reveal">
              <div>
                <dt>Nama perusahaan</dt>
                <dd>CV. Karya Putra Ragil</dd>
              </div>
              <div>
                <dt>Tanggal berdiri</dt>
                <dd>19 September 2015</dd>
              </div>
              <div>
                <dt>Bidang usaha</dt>
                <dd>Kontraktor, perdagangan, persewaan alat bangunan, jasa, dan supplier</dd>
              </div>
              <div>
                <dt>Akta notaris</dt>
                <dd>Dian Nuryanti, S.E., S.H., M.Kn</dd>
              </div>
              <div>
                <dt>Nomor akta</dt>
                <dd>AHU-00483.AH.02.01 TH 2018, tanggal 19 November 2018</dd>
              </div>
              <div>
                <dt>SK Kemenkumham RI</dt>
                <dd>AHU-0011956-AH.01.14 Tahun 2021</dd>
              </div>
              <div>
                <dt>NIB</dt>
                <dd>1239000211793</dd>
              </div>
              <div>
                <dt>Alamat</dt>
                <dd>Desa Tileng RT 001/RW 001, Kec. Dagangan, Kab. Madiun, Jawa Timur 63172</dd>
              </div>
              <div>
                <dt>Sertifikasi bidang</dt>
                <dd>
                  <span className="ph" data-nosnippet="">Nomor SBU / sertifikat konstruksi</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <CtaSection lang="id" />
      </main>
    </>
  );
}
