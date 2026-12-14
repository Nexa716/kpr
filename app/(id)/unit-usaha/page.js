import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Konstruksi, Las & Mekanikal Elektrikal di Madiun | KPR",
  description: "Unit usaha KPR di Madiun: konstruksi & sipil, pengelasan & fabrikasi logam, mekanikal elektrikal, supplier material, dan sewa alat bangunan.",
  ogTitle: "Konstruksi, Las & Mekanikal Elektrikal di Madiun | KPR",
  ogDescription: "Unit usaha KPR di Madiun: konstruksi & sipil, pengelasan & fabrikasi logam, mekanikal elektrikal, supplier material, dan sewa alat bangunan.",
  locale: "id_ID",
  path: "/unit-usaha",
  alternates: { id: "/unit-usaha", en: "/en/business-units", "x-default": "/unit-usaha" },
});

export default function BusinessUnitsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 2)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Kanopi dan pagar putih terpasang di rumah tinggal" loading="eager" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Unit Usaha</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Perusahaan multi-sektor dengan "}
              <em>pilar bisnis yang terintegrasi.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Dari konstruksi dan fabrikasi hingga perdagangan material, setiap unit KPR saling melengkapi dalam satu ekosistem usaha.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="ugrid ugrid-lg">
              <Link id="konstruksi" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 42h36" />
                    <rect x="10" y="22" width="14" height="20" />
                    <path d="M14 27h2M18 27h2M14 32h2M18 32h2M14 37h2M18 37h2" />
                    <path d="M32 42V8" />
                    <path d="M26 8h18M32 8l-6 6M32 14h6" />
                    <path d="M40 8v12" stroke="#DD611F" />
                    <rect x="38" y="20" width="4" height="4" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">01</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Konstruksi & Sipil"}</h3>
                  <p className="udesc">Dari perencanaan hingga serah terima: bangunan gedung, rumah, dan pekerjaan sipil untuk instansi pemerintah, swasta, maupun perorangan.</p>
                  <ul className="ulist">
                    <li>Pembangunan dan renovasi gedung</li>
                    <li>Pekerjaan sipil</li>
                    <li>Rooftop dan covering</li>
                  </ul>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Kanopi dan pagar putih terpasang di rumah tinggal" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="fabrikasi" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 30c0-9 6-16 14-16s14 7 14 16" />
                    <path d="M8 30h32v6a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" />
                    <rect x="16" y="31" width="16" height="5" rx="1" stroke="#DD611F" />
                    <path d="M24 14V9M20 10h8" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">02</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Pengelasan & Fabrikasi Logam"}</h3>
                  <p className="udesc">Rangka baja, kanopi, pagar, dan produk logam atau aluminium, dikerjakan presisi sesuai gambar dan kebutuhan Anda.</p>
                  <ul className="ulist">
                    <li>Kanopi, pagar, dan teralis custom</li>
                    <li>Rangka dan struktur baja</li>
                    <li>Mesin keperluan khusus</li>
                  </ul>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Pagar besi custom dengan ornamen gunungan wayang" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="mekanikal-elektrikal" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="24" cy="24" r="6" stroke="#DD611F" />
                    <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2" />
                    <circle cx="24" cy="24" r="12" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">03</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Mekanikal & Elektrikal"}</h3>
                  <p className="udesc">Instalasi, perawatan, dan perbaikan sistem mekanikal-elektrikal untuk gedung dan industri, supaya operasional tetap berjalan.</p>
                  <ul className="ulist">
                    <li>{"Building maintenance M&E industri"}</li>
                    <li>Instalasi mekanikal</li>
                    <li>Instalasi elektrikal</li>
                  </ul>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Pekerja mengelas struktur baja di proyek konstruksi saat senja" loading="lazy" width={1376} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="toko-bangunan" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6" y="32" width="36" height="8" />
                    <rect x="10" y="22" width="28" height="10" />
                    <rect x="14" y="12" width="20" height="10" stroke="#DD611F" />
                    <path d="M18 32v8M30 32v8M24 22v10" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">04</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Perdagangan, Supplier & Sewa Alat"}</h3>
                  <p className="udesc">Material bangunan untuk proyek besar maupun kebutuhan sehari-hari, serta persewaan alat bangunan.</p>
                  <ul className="ulist">
                    <li>Bahan bangunan</li>
                    <li>Suplai material proyek</li>
                    <li>Sewa alat konstruksi</li>
                  </ul>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg" alt="Mesin molen dan perancah oranye untuk persewaan alat bangunan" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="fnb" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 22h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
                    <path d="M34 25h3a4 4 0 0 1 0 8h-4" />
                    <path d="M6 42h30" />
                    <path d="M17 16c-2-2 2-4 0-7M23 16c-2-2 2-4 0-7M29 16c-2-2 2-4 0-7" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">05</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Food & Beverage"}</h3>
                  <p className="udesc">Payung usaha untuk warung serta toko makanan dan minuman.</p>
                  <ul className="ulist">
                    <li>Perdagangan bahan makanan</li>
                    <li>Usaha kuliner</li>
                  </ul>
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Interior ruang usaha kuliner dengan meja kayu dan lampu gantung" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="travel" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 26l8 2 8-8-12-8 4-2 16 4 6-6c2-2 5-2 6 0 1 1 1 4-1 6l-6 6 4 16-2 4-8-12-8 8 2 8-2 2-5-7-7-5z" />
                    <path d="M6 44h14" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">06</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Tour & Travel"}</h3>
                  <p className="udesc">Layanan perjalanan wisata.</p>
                  <ul className="ulist" />
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Rangka pagar besi tinggi dengan latar langit dan pohon kelapa" loading="lazy" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="rental" style={{ scrollMarginTop: "6rem" }} href="/kontak" className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 34v-8l5-10h22l7 10h2v8H6z" />
                    <path d="M12 26h24" />
                    <circle cx="14" cy="36" r="4" stroke="#DD611F" />
                    <circle cx="34" cy="36" r="4" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">07</span>
                    <span className="ubadge ubadge-ok">Beroperasi</span>
                  </div>
                  <h3 className="uname">{"Rental & Carter"}</h3>
                  <p className="udesc">Layanan rental dan carter.</p>
                  <ul className="ulist" />
                  <span className="umore">
                    {"Lihat detail "}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Rangka pagar besi tinggi dengan latar langit dan pohon kelapa" loading="lazy" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <CtaSection lang="id" />
      </main>
    </>
  );
}
