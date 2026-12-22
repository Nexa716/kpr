import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import FormSection from "@/components/FormSection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Investor & Kemitraan | CV. Karya Putra Ragil",
  description: "Peluang investasi dan kemitraan di Karya Putra Ragil: grup usaha di Madiun, Jawa Timur yang berkembang dari konstruksi ke perdagangan, F&B, dan tour & travel.",
  ogTitle: "Investor & Kemitraan | CV. Karya Putra Ragil",
  ogDescription: "Peluang investasi dan kemitraan di Karya Putra Ragil: grup usaha di Madiun, Jawa Timur yang berkembang dari konstruksi ke perdagangan, F&B, dan tour & travel.",
  locale: "id_ID",
  path: "/investor",
  alternates: { id: "/investor", en: "/en/investors", "x-default": "/investor" },
});

export default function InvestorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 4)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Pekerja mengelas struktur baja di proyek konstruksi saat senja" loading="eager" width={1376} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{"Investor & Kemitraan"}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Mendorong pertumbuhan berkelanjutan, "}
              <em>menciptakan nilai jangka panjang.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Kami membuka peluang kemitraan strategis untuk mempercepat ekspansi.</p>
          </div>
        </section>
        <section className="ifacts">
          <div className="wrap">
            <div className="ifacts-g">
              <div className="ifact reveal">
                <span className="ifact-n">2015</span>
                <span className="ifact-l">Sejak berdiri</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">7</span>
                <span className="ifact-l">Unit usaha</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">Madiun</span>
                <span className="ifact-l">Jawa Timur</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">Lengkap</span>
                <span className="ifact-l">Legalitas</span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Kenapa KPR</p>
                <h2 className="mt-5">
                  {"Alasan untuk "}
                  <em>tumbuh bersama</em>
                  {" kami."}
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">Tiga hal yang menjadi dasar setiap kerja sama kami.</p>
              </div>
            </div>
            <div className="ugrid icards">
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 40h32" />
                    <rect x="12" y="28" width="24" height="12" />
                    <rect x="16" y="18" width="16" height="10" />
                    <path d="M24 8v10" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">01</span>
                  </div>
                  <h3 className="uname">Fondasi yang jelas</h3>
                  <p className="udesc">Beroperasi sejak 2015 dengan legalitas lengkap dan klien dari sektor pemerintah, swasta, dan perorangan.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="24" r="5" />
                    <circle cx="36" cy="12" r="5" />
                    <circle cx="36" cy="36" r="5" />
                    <path d="M17 22l14-8M17 26l14 8" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">02</span>
                  </div>
                  <h3 className="uname">Usaha yang saling terhubung</h3>
                  <p className="udesc">Proyek konstruksi menggerakkan fabrikasi dan suplai material. Toko bangunan menjadi dasar toko online.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M24 6l14 6v10c0 9-6 16-14 20-8-4-14-11-14-20V12z" />
                    <path d="M18 24l4 4 8-8" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">03</span>
                  </div>
                  <h3 className="uname">Tata kelola yang hati-hati</h3>
                  <p className="udesc">Keputusan diambil dengan prinsip kehati-hatian dan Good Corporate Governance.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
        <section className="sec light">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Peta Pertumbuhan</p>
                <h2 className="mt-5">
                  {"Dari bengkel las menuju "}
                  <em>perusahaan multi-sektor</em>
                  .
                </h2>
              </div>
            </div>
            <ol className="itl" data-itl="">
              <span className="itl-track">
                <span className="itl-fill" />
              </span>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">2015</p>
                <h3 className="itl-t">Berdiri</h3>
                <p className="itl-d">Didirikan 19 September 2015, berkantor pusat di Madiun.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Saat ini</p>
                <h3 className="itl-t">Berjalan</h3>
                <p className="itl-d">Konstruksi, fabrikasi logam, mekanikal-elektrikal, toko bangunan dan supplier.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Saat ini</p>
                <h3 className="itl-t">{"Food & Beverage"}</h3>
                <p className="itl-d">Unit kuliner yang melengkapi perdagangan bahan makanan.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Saat ini</p>
                <h3 className="itl-t">{"Tour & Travel, Rental & Carter"}</h3>
                <p className="itl-d">Layanan rental, carter, dan perjalanan wisata.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Ke depan</p>
                <h3 className="itl-t">{"Situs & toko online"}</h3>
                <p className="itl-d">Kanal online untuk tiap unit usaha.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec" id="legalitas">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Legalitas</p>
                <h2 className="mt-5">
                  {"Terdaftar dan "}
                  <em>berizin resmi</em>
                  .
                </h2>
              </div>
            </div>
            <div className="ugrid icards">
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 6h14l8 8v28H14z" />
                    <path d="M28 6v8h8" />
                    <path d="M19 24h12M19 30h12M19 36h7" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">01</span>
                  </div>
                  <h3 className="uname">Akta Notaris</h3>
                  <p className="udesc">Dian Nuryanti, S.E., S.H., M.Kn. Nomor akta AHU-00483.AH.02.01 TH 2018, tanggal 19 November 2018.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M24 6l14 6v10c0 9-6 16-14 20-8-4-14-11-14-20V12z" />
                    <path d="M18 24l4 4 8-8" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">02</span>
                  </div>
                  <h3 className="uname">SK Kemenkumham RI</h3>
                  <p className="udesc">AHU-0011956-AH.01.14 Tahun 2021.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6" y="12" width="36" height="24" rx="2" />
                    <circle cx="16" cy="24" r="4" stroke="#DD611F" />
                    <path d="M26 20h10M26 26h8" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">03</span>
                  </div>
                  <h3 className="uname">NIB</h3>
                  <p className="udesc">Nomor Induk Berusaha 1239000211793.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
        <section className="sec light">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Peluang Kemitraan</p>
                <h2 className="mt-5">
                  {"Ruang untuk "}
                  <em>bekerja sama</em>
                  .
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">Beberapa bentuk kerja sama yang bisa kita diskusikan.</p>
              </div>
            </div>
            <div className="ugrid icards">
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 22l8-8 8 4 6-4 14 10-8 8" />
                    <path d="M14 26l8 8 4-2 4 4" stroke="#DD611F" />
                    <path d="M6 22l6 6" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">01</span>
                  </div>
                  <h3 className="uname">Kolaborasi proyek</h3>
                  <p className="udesc">Kerja sama pada proyek konstruksi dan fabrikasi logam, dari perencanaan sampai pelaksanaan.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6" y="14" width="22" height="18" />
                    <path d="M28 20h8l6 6v6H28z" />
                    <circle cx="14" cy="36" r="3" stroke="#DD611F" />
                    <circle cx="34" cy="36" r="3" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">02</span>
                  </div>
                  <h3 className="uname">{"Pasokan material & peralatan"}</h3>
                  <p className="udesc">Kemitraan suplai material bangunan dan persewaan alat untuk kebutuhan proyek.</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
              <div className="ucard reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M24 42V22" />
                    <path d="M24 26c-8 0-12-5-12-12 8 0 12 5 12 12z" />
                    <path d="M24 22c0-7 4-12 12-12 0 7-4 12-12 12z" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">03</span>
                  </div>
                  <h3 className="uname">Pengembangan unit usaha</h3>
                  <p className="udesc">{"Ikut membesarkan unit Food & Beverage Tour & Travel, serta Rental & Carter."}</p>
                </div>
                <span className="ubar" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="idoc reveal">
              <div className="ucard-ico">
                <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 6h14l8 8v28H14z" />
                  <path d="M28 6v8h8" />
                  <path d="M19 24h12M19 30h12M19 36h7" stroke="#DD611F" />
                </svg>
              </div>
              <div className="idoc-t">
                <p className="kicker ukick">Dokumen</p>
                <h2>
                  {"Company deck tersedia "}
                  <em>atas permintaan</em>
                  .
                </h2>
                <p className="mute">Profil perusahaan dan dokumen pendukung kami kirimkan langsung setelah diskusi awal.</p>
              </div>
              <a href="https://wa.me/6285156778896?text=Halo%20KPR%2C%20saya%20tertarik%20dengan%20peluang%20kemitraan%20dan%20ingin%20meminta%20company%20deck%20CV.%20Karya%20Putra%20Ragil." target="_blank" rel="noopener" className="btn btn-cu idoc-b">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
                  <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.5-2.5l.9-1-1-2z" />
                </svg>
                Minta company deck via WhatsApp
              </a>
            </div>
          </div>
        </section>
        <FormSection kind="investor" lang="id" />
        <Faq page="investor" lang="id" className="sec light" />
        <CtaSection lang="id" />
      </main>
    </>
  );
}
