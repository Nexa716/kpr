import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import HeroFacts from "@/components/HeroFacts";
import FactStrip from "@/components/FactStrip";
import UnitShowcase from "@/components/UnitShowcase";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kontraktor & Bengkel Las di Madiun | CV. Karya Putra Ragil",
  description: "Kontraktor dan fabrikasi di Madiun, Jawa Timur sejak 2015: konstruksi, bengkel las, mekanikal elektrikal, supplier, sewa alat, F&B, dan tour & travel.",
  ogTitle: "Kontraktor & Bengkel Las di Madiun | CV. Karya Putra Ragil",
  ogDescription: "Kontraktor dan fabrikasi di Madiun, Jawa Timur sejak 2015: konstruksi, bengkel las, mekanikal elektrikal, supplier, sewa alat, F&B, dan tour & travel.",
  locale: "id_ID",
  path: "/",
  alternates: { id: "/", en: "/en", "x-default": "/" },
});

export default function HomePage() {
  return (
    <>
      <main>
        <section className="hero relative min-h-[100svh] flex items-end overflow-hidden">
          <Image data-parallax="" src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Pekerja mengelas struktur baja di proyek konstruksi saat senja" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "65% 50%", filter: "saturate(.8)" }} width={1376} height={768} sizes="(max-width: 767px) 150vw, 100vw" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(26,26,26,.95) 20%,rgba(26,26,26,.6) 60%,rgba(26,26,26,.35)),linear-gradient(0deg,#1A1A1A,transparent 45%)" }} />
          <div className="wrap relative w-full pb-24 pt-40">
            <span className="cu-rule reveal" />
            <p className="kicker reveal mt-6">
              <span className="kicker-co">CV. Karya Putra Ragil · </span>
              Madiun, Jawa Timur
            </p>
            <h1 className="mt-6 max-w-4xl hero-title" data-lines="">
              <span className="ln">
                <span style={{ transitionDelay: "0.15s" }}>{"Membangun"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.24s" }}>{"dengan"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.33s" }}>{"presisi,"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.42s" }}><em>sinergi</em></span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.51s" }}>{"dalam"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.60s" }}>{"ekspansi."}</span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg reveal">Berakar kuat pada sektor konstruksi dan fabrikasi logam, kini berekspansi ke bidang perdagangan, kuliner, tour dan travel.</p>
            <div className="hero-cta mt-10 flex flex-wrap gap-3 reveal">
              <Link href="/unit-usaha" className="btn btn-cu">Lihat Unit Usaha →</Link>
              <Link href="/investor" className="btn btn-line">Untuk Investor</Link>
            </div>
            <HeroFacts lang="id" />
          </div>
          <div className="scroll-ind" aria-hidden="true">
            <span />
          </div>
        </section>
        <FactStrip lang="id" />
        <section className="light sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal">
              <p className="kicker">Tentang Kami</p>
              <h2 className="mt-5">
                {"Berawal dari bengkel las. "}
                <em>Berekspansi</em>
                {" menjadi perusahaan multi-sektor."}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="text-lg">CV. Karya Putra Ragil, perusahaan yang didirikan pada 19 September 2015 dan berkantor pusat di Madiun, Jawa Timur.</p>
              <p className="mute mt-5">Kami bekerja untuk klien pemerintah, swasta, dan perorangan. Fondasi kami sederhana: manajemen operasional yang tertib, pengelolaan risiko yang hati-hati, dan kemitraan yang dijaga dengan baik.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>19.09.2015</p>
                  <p className="mute text-sm mt-1">Tanggal berdiri</p>
                </div>
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>Madiun</p>
                  <p className="mute text-sm mt-1">Kantor pusat, Jawa Timur</p>
                </div>
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>NIB</p>
                  <p className="mute text-sm mt-1">1239000211793</p>
                </div>
              </div>
              <Link href="/tentang" className="link inline-block mt-10">Profil perusahaan →</Link>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Unit Usaha</p>
                <h2 className="mt-5">
                  {"Satu grup usaha terintegrasi dengan "}
                  <em>pilar bisnis</em>
                  {" yang saling bersinergi."}
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">Dari konstruksi dan fabrikasi hingga perdagangan material, setiap unit KPR saling melengkapi dalam satu ekosistem usaha.</p>
                <div className="mt-5">
                  <Link href="/unit-usaha" className="link">Semua unit →</Link>
                </div>
              </div>
            </div>
            <UnitShowcase lang="id" />
            <div className="uall">
              <Link href="/unit-usaha" className="btn btn-line">Lihat semua unit usaha →</Link>
            </div>
          </div>
        </section>
        <section className="sec border-t hair">
          <div className="wrap">
            <div className="flex flex-wrap justify-between items-end gap-6 mb-12 reveal">
              <div>
                <p className="kicker">Proyek</p>
                <h2 className="mt-5">Hasil kerja tim kami.</h2>
              </div>
              <Link href="/proyek" className="link">Lihat portofolio →</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 proj2">
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Kanopi dan pagar putih terpasang di rumah tinggal" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Pagar besi custom dengan ornamen gunungan wayang" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Interior ruang usaha kuliner dengan meja kayu dan lampu gantung" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Rangka dan besi hollow di workshop fabrikasi logam" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>
        <Faq page="home" lang="id" />
        <CtaSection lang="id" />
      </main>
    </>
  );
}
