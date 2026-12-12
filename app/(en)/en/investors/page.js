import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import FormSection from "@/components/FormSection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Investors & Partnerships | CV. Karya Putra Ragil",
  description: "Investment and partnership opportunities with Karya Putra Ragil, a business group in Madiun, East Java expanding from construction into trading, F&B and travel.",
  ogTitle: "Investors & Partnerships | CV. Karya Putra Ragil",
  ogDescription: "Investment and partnership opportunities with Karya Putra Ragil, a business group in Madiun, East Java expanding from construction into trading, F&B and travel.",
  locale: "en_US",
  path: "/en/investors",
  alternates: { id: "/investor", en: "/en/investors", "x-default": "/investor" },
});

export default function InvestorsEnPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", 4)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Workers welding a steel structure on a construction site at dusk" loading="eager" width={1376} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{"Investors & Partnerships"}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Grow with us, "}
              <em>create jobs</em>
              {" along the way."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">We are looking for partners who want to help scale our business units and create new employment opportunities.</p>
          </div>
        </section>
        <section className="ifacts">
          <div className="wrap">
            <div className="ifacts-g">
              <div className="ifact reveal">
                <span className="ifact-n">2015</span>
                <span className="ifact-l">Established</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">6</span>
                <span className="ifact-l">Business units</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">Madiun</span>
                <span className="ifact-l">East Java</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">Complete</span>
                <span className="ifact-l">Legal standing</span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Why KPR</p>
                <h2 className="mt-5">
                  {"Reasons to "}
                  <em>grow with us</em>
                  .
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">Three things that underpin every partnership we build.</p>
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
                  <h3 className="uname">A clear foundation</h3>
                  <p className="udesc">Operating since 2015 with full legal standing and clients across government, private and individual sectors.</p>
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
                  <h3 className="uname">Connected businesses</h3>
                  <p className="udesc">Construction projects drive fabrication and material supply. The building store lays the ground for online sales.</p>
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
                  <h3 className="uname">Careful governance</h3>
                  <p className="udesc">Decisions follow prudence and Good Corporate Governance.</p>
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
                <p className="kicker ukick">Growth Map</p>
                <h2 className="mt-5">
                  {"From a welding shop to a "}
                  <em>business group</em>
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
                <h3 className="itl-t">Founded</h3>
                <p className="itl-d">Established as the successor to PT. Karya Putra Ragil in Madiun.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Today</p>
                <h3 className="itl-t">Running</h3>
                <p className="itl-d">Construction, metal fabrication, mechanical-electrical, building store and supply.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Today</p>
                <h3 className="itl-t">{"Food & Beverage"}</h3>
                <p className="itl-d">A culinary unit complementing our food supply trade.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Today</p>
                <h3 className="itl-t">{"Tour & Travel (Rental & Charter)"}</h3>
                <p className="itl-d">Rental, charter and tour travel services.</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">Ahead</p>
                <h3 className="itl-t">{"Websites & online stores"}</h3>
                <p className="itl-d">An online channel for each business unit.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Legal Standing</p>
                <h2 className="mt-5">
                  {"Registered and "}
                  <em>fully licensed</em>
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
                  <h3 className="uname">Notarial Deed</h3>
                  <p className="udesc">Dian Nuryanti, S.E., S.H., M.Kn. Deed number AHU-00483.AH.02.01 TH 2018, dated 19 November 2018.</p>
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
                  <h3 className="uname">Ministry of Law Decree</h3>
                  <p className="udesc">AHU-0011956-AH.01.14 of 2021.</p>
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
                  <h3 className="uname">Business ID (NIB)</h3>
                  <p className="udesc">Business registration number 1239000211793.</p>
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
                <p className="kicker ukick">Partnership Opportunities</p>
                <h2 className="mt-5">
                  {"Room to "}
                  <em>work together</em>
                  .
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">A few ways we can collaborate. Let's talk through what fits.</p>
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
                  <h3 className="uname">Project collaboration</h3>
                  <p className="udesc">Partnering on construction and metal fabrication projects, from planning to delivery.</p>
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
                  <h3 className="uname">{"Materials & equipment supply"}</h3>
                  <p className="udesc">Supply partnerships for building materials and equipment rental on projects.</p>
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
                  <h3 className="uname">New unit development</h3>
                  <p className="udesc">{"Help grow our Food & Beverage and Tour & Travel units, including rental and charter."}</p>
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
                <p className="kicker ukick">Documents</p>
                <h2>
                  {"Company deck "}
                  <em>on request</em>
                  .
                </h2>
                <p className="mute">We share our company profile and supporting documents directly after a first conversation.</p>
              </div>
              <a href="https://wa.me/6285156778896?text=Hello%20KPR%2C%20I%20am%20interested%20in%20partnership%20opportunities%20and%20would%20like%20to%20request%20the%20CV.%20Karya%20Putra%20Ragil%20company%20deck." target="_blank" rel="noopener" className="btn btn-cu idoc-b">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
                  <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.5-2.5l.9-1-1-2z" />
                </svg>
                Request the company deck via WhatsApp
              </a>
            </div>
          </div>
        </section>
        <FormSection kind="investor" lang="en" />
        <Faq page="investor" lang="en" className="sec light" />
        <CtaSection lang="en" />
      </main>
    </>
  );
}
