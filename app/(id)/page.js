import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import HeroFacts from "@/components/HeroFacts";
import FactStrip from "@/components/FactStrip";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kontraktor & Bengkel Las di Madiun | CV. Karya Putra Ragil",
  description: "Kontraktor di Madiun sejak 2015: konstruksi, bengkel las & fabrikasi logam, mekanikal elektrikal, supplier material, dan sewa alat. Hubungi via WhatsApp.",
  ogTitle: "Kontraktor & Bengkel Las di Madiun | CV. Karya Putra Ragil",
  ogDescription: "Kontraktor di Madiun sejak 2015: konstruksi, bengkel las & fabrikasi logam, mekanikal elektrikal, supplier material, dan sewa alat. Hubungi via WhatsApp.",
  locale: "id_ID",
  path: "/",
  alternates: { id: "/", en: "/en", "x-default": "/" },
});

export default function HomePage() {
  return (
    <>
      <main>
        <section className="hero relative min-h-[100svh] flex items-end overflow-hidden">
          <Image data-parallax="" src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Struktur baja proyek konstruksi saat senja" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "65% 50%", filter: "saturate(.8)" }} width={1376} height={768} sizes="(max-width: 767px) 230vw, 100vw" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(26,26,26,.95) 20%,rgba(26,26,26,.6) 60%,rgba(26,26,26,.35)),linear-gradient(0deg,#1A1A1A,transparent 45%)" }} />
          <div className="wrap relative w-full pb-24 pt-40">
            <span className="cu-rule reveal" />
            <p className="kicker reveal mt-6">
              <span className="kicker-co">CV. Karya Putra Ragil · </span>
              Madiun, Jawa Timur
            </p>
            <h1 className="mt-6 max-w-4xl hero-title" data-lines="">
              <span className="ln">
                <span style={{ transitionDelay: "0.15s" }}>Membangun</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.24s" }}>dengan</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.33s" }}>presisi.</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.42s" }}>
                  <em>Tumbuh</em>
                </span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.51s" }}>lewat</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.60s" }}>kemitraan.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg reveal">Grup usaha yang berakar di konstruksi dan fabrikasi logam, kini berkembang ke perdagangan, kuliner, dan perjalanan.</p>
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
                <em>Bertumbuh</em>
                {" menjadi grup usaha."}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="text-lg">CV. Karya Putra Ragil berdiri pada 19 September 2015 di Madiun, Jawa Timur, sebagai pengembangan dari PT. Karya Putra Ragil.</p>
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
                  {"Satu grup, "}
                  <em>enam bidang</em>
                  {" yang saling menguatkan."}
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">Dari konstruksi dan fabrikasi hingga perdagangan material, setiap unit KPR saling melengkapi dalam satu ekosistem usaha.</p>
                <div className="mt-5">
                  <Link href="/unit-usaha" className="link">Semua unit →</Link>
                </div>
              </div>
            </div>
            <div className="ugrid swipe">
              <Link href="/unit-usaha#konstruksi" className="ucard reveal" style={{ "--d": "0.00s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 42h36" />
                    <rect x="10" y="22" width="14" height="20" />
                    <path d="M14 27h2M18 27h2M14 32h2M18 32h2M14 37h2M18 37h2" />
                    <path d="M32 42V8" />
                    <path d="M26 8h18M32 8l-6 6M32 14h6" />
                    <path d="M40 8v12" stroke="#FE531D" />
                    <rect x="38" y="20" width="4" height="4" stroke="#FE531D" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">01</span>
                    <span className="ubadge ubadge-ok">Aktif</span>
                  </div>
                  <h3 className="uname">{"Konstruksi & Sipil"}</h3>
                  <p className="udesc">Dari perencanaan hingga serah terima: bangunan gedung, rumah, dan pekerjaan sipil untuk instansi pemerintah, swasta, maupun perorangan.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link href="/unit-usaha#fabrikasi" className="ucard reveal" style={{ "--d": "0.06s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 30c0-9 6-16 14-16s14 7 14 16" />
                    <path d="M8 30h32v6a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" />
                    <rect x="16" y="31" width="16" height="5" rx="1" stroke="#FE531D" />
                    <path d="M24 14V9M20 10h8" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">02</span>
                    <span className="ubadge ubadge-ok">Aktif</span>
                  </div>
                  <h3 className="uname">{"Pengelasan & Fabrikasi Logam"}</h3>
                  <p className="udesc">Rangka baja, kanopi, pagar, dan produk logam atau aluminium, dikerjakan presisi sesuai gambar dan kebutuhan Anda.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link href="/unit-usaha#mekanikal-elektrikal" className="ucard reveal" style={{ "--d": "0.12s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="24" cy="24" r="6" stroke="#FE531D" />
                    <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2" />
                    <circle cx="24" cy="24" r="12" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">03</span>
                    <span className="ubadge ubadge-ok">Aktif</span>
                  </div>
                  <h3 className="uname">{"Mekanikal & Elektrikal"}</h3>
                  <p className="udesc">Instalasi, perawatan, dan perbaikan sistem mekanikal-elektrikal untuk gedung dan industri, supaya operasional tetap berjalan.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link href="/unit-usaha#toko-bangunan" className="ucard reveal" style={{ "--d": "0.18s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6" y="32" width="36" height="8" />
                    <rect x="10" y="22" width="28" height="10" />
                    <rect x="14" y="12" width="20" height="10" stroke="#FE531D" />
                    <path d="M18 32v8M30 32v8M24 22v10" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">04</span>
                    <span className="ubadge ubadge-ok">Aktif</span>
                  </div>
                  <h3 className="uname">{"Perdagangan, Supplier & Sewa Alat"}</h3>
                  <p className="udesc">Material bangunan untuk proyek besar maupun kebutuhan sehari-hari, serta persewaan alat bangunan.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link href="/unit-usaha#fnb" className="ucard reveal" style={{ "--d": "0.24s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 22h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
                    <path d="M34 25h3a4 4 0 0 1 0 8h-4" />
                    <path d="M6 42h30" />
                    <path d="M17 16c-2-2 2-4 0-7M23 16c-2-2 2-4 0-7M29 16c-2-2 2-4 0-7" stroke="#FE531D" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">05</span>
                    <span className="ubadge">Dalam pengembangan</span>
                  </div>
                  <h3 className="uname">{"Food & Beverage"}</h3>
                  <p className="udesc">Unit kuliner yang sedang kami kembangkan, melengkapi perdagangan bahan makanan yang sudah berjalan.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link href="/unit-usaha#travel" className="ucard reveal" style={{ "--d": "0.30s" }}>
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 26l8 2 8-8-12-8 4-2 16 4 6-6c2-2 5-2 6 0 1 1 1 4-1 6l-6 6 4 16-2 4-8-12-8 8 2 8-2 2-5-7-7-5z" />
                    <path d="M6 44h14" stroke="#FE531D" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">06</span>
                    <span className="ubadge">Direncanakan</span>
                  </div>
                  <h3 className="uname">{"Tour & Travel"}</h3>
                  <p className="udesc">Layanan perjalanan wisata yang akan dibuka seiring pertumbuhan grup.</p>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
            </div>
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 swipe">
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Kanopi dan pagar hunian" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Pagar ornamen wayang" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Interior komersial" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Workshop fabrikasi" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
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
