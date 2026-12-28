import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import FormSection from "@/components/FormSection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { textFor } from "@/lib/i18n";

export default function InvestorsPage({ lang }) {
  const t = textFor(lang).investors;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 4)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt={t.k1} loading="eager" width={1376} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{t.k2}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {t.k3}
              <em>{t.k4}</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">{t.k5}</p>
          </div>
        </section>
        <section className="ifacts">
          <div className="wrap">
            <div className="ifacts-g">
              <div className="ifact reveal">
                <span className="ifact-n">2015</span>
                <span className="ifact-l">{t.k6}</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">7</span>
                <span className="ifact-l">{t.k7}</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">Madiun</span>
                <span className="ifact-l">{t.k8}</span>
              </div>
              <div className="ifact reveal">
                <span className="ifact-n">{t.k9}</span>
                <span className="ifact-l">{t.k10}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">{t.k11}</p>
                <h2 className="mt-5">
                  {t.k12}
                  <em>{t.k13}</em>
                  {t.k14}
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">{t.k15}</p>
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
                  <h3 className="uname">{t.k16}</h3>
                  <p className="udesc">{t.k17}</p>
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
                  <h3 className="uname">{t.k18}</h3>
                  <p className="udesc">{t.k19}</p>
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
                  <h3 className="uname">{t.k20}</h3>
                  <p className="udesc">{t.k21}</p>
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
                <p className="kicker ukick">{t.k22}</p>
                <h2 className="mt-5">
                  {t.k23}
                  <em>{t.k24}</em>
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
                <h3 className="itl-t">{t.k25}</h3>
                <p className="itl-d">{t.k26}</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">{t.k27}</p>
                <h3 className="itl-t">{t.k28}</h3>
                <p className="itl-d">{t.k29}</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">{t.k27}</p>
                <h3 className="itl-t">{"Food & Beverage"}</h3>
                <p className="itl-d">{t.k30}</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">{t.k27}</p>
                <h3 className="itl-t">{t.k31}</h3>
                <p className="itl-d">{t.k32}</p>
              </li>
              <li className="itl-i reveal">
                <span className="itl-dot" />
                <p className="itl-k">{t.k33}</p>
                <h3 className="itl-t">{t.k34}</h3>
                <p className="itl-d">{t.k35}</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="sec" id="legalitas">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">{t.k36}</p>
                <h2 className="mt-5">
                  {t.k37}
                  <em>{t.k38}</em>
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
                  <h3 className="uname">{t.k39}</h3>
                  <p className="udesc">{t.k40}</p>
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
                  <h3 className="uname">{t.k41}</h3>
                  <p className="udesc">{t.k42}</p>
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
                  <h3 className="uname">{t.k43}</h3>
                  <p className="udesc">{t.k44}</p>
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
                <p className="kicker ukick">{t.k45}</p>
                <h2 className="mt-5">
                  {t.k46}
                  <em>{t.k47}</em>
                  .
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">{t.k48}</p>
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
                  <h3 className="uname">{t.k49}</h3>
                  <p className="udesc">{t.k50}</p>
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
                  <h3 className="uname">{t.k51}</h3>
                  <p className="udesc">{t.k52}</p>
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
                  <h3 className="uname">{t.k53}</h3>
                  <p className="udesc">{t.k54}</p>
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
                <p className="kicker ukick">{t.k55}</p>
                <h2>
                  {t.k56}
                  <em>{t.k57}</em>
                  .
                </h2>
                <p className="mute">{t.k58}</p>
              </div>
              <a href={t.k59} target="_blank" rel="noopener" className="btn btn-cu idoc-b">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
                  <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.5-2.5l.9-1-1-2z" />
                </svg>{t.k60}</a>
            </div>
          </div>
        </section>
        <FormSection kind="investor" lang={lang} />
        <Faq page="investor" lang={lang} className="sec light" />
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
