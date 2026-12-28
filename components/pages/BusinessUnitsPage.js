import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { textFor } from "@/lib/i18n";
import { ROUTES } from "@/lib/site";

export default function BusinessUnitsPage({ lang }) {
  const t = textFor(lang).units;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 2)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt={t.k1} loading="eager" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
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
        <section className="sec">
          <div className="wrap">
            <div className="ugrid ugrid-lg">
              <Link id={t.k6} style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{t.k8}</h3>
                  <p className="udesc">{t.k9}</p>
                  <ul className="ulist">
                    <li>{t.k10}</li>
                    <li>{t.k11}</li>
                    <li>{t.k12}</li>
                  </ul>
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt={t.k1} loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id={t.k14} style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{t.k15}</h3>
                  <p className="udesc">{t.k16}</p>
                  <ul className="ulist">
                    <li>{t.k17}</li>
                    <li>{t.k18}</li>
                    <li>{t.k19}</li>
                  </ul>
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt={t.k20} loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id={t.k21} style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{t.k22}</h3>
                  <p className="udesc">{t.k23}</p>
                  <ul className="ulist">
                    <li>{t.k24}</li>
                    <li>{t.k25}</li>
                    <li>{t.k26}</li>
                  </ul>
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt={t.k27} loading="lazy" width={1376} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id={t.k28} style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{t.k29}</h3>
                  <p className="udesc">{t.k30}</p>
                  <ul className="ulist">
                    <li>{t.k31}</li>
                    <li>{t.k32}</li>
                    <li>{t.k33}</li>
                  </ul>
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg" alt={t.k34} loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id={t.k35} style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{"Food & Beverage"}</h3>
                  <p className="udesc">{t.k36}</p>
                  <ul className="ulist">
                    <li>{t.k37}</li>
                    <li>{t.k38}</li>
                  </ul>
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt={t.k39} loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="travel" style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
                <div className="ucard-ico">
                  <svg className="uico" viewBox="0 0 48 48" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 26l8 2 8-8-12-8 4-2 16 4 6-6c2-2 5-2 6 0 1 1 1 4-1 6l-6 6 4 16-2 4-8-12-8 8 2 8-2 2-5-7-7-5z" />
                    <path d="M6 44h14" stroke="#DD611F" />
                  </svg>
                </div>
                <div className="ucard-body">
                  <div className="ucard-top">
                    <span className="unum">06</span>
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{"Tour & Travel"}</h3>
                  <p className="udesc">{t.k40}</p>
                  <ul className="ulist" />
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/proyek/foto-33.jpg" alt={t.k41} loading="lazy" width={1200} height={675} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
              <Link id="rental" style={{ scrollMarginTop: "6rem" }} href={ROUTES[lang][6]} className="ucard ucard-lg reveal">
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
                    <span className="ubadge ubadge-ok">{t.k7}</span>
                  </div>
                  <h3 className="uname">{t.k42}</h3>
                  <p className="udesc">{t.k43}</p>
                  <ul className="ulist" />
                  <span className="umore">
                    {t.k13}
                    <i>→</i>
                  </span>
                  <span className="uarrow">→</span>
                </div>
                <div className="uphoto">
                  <Image src="/images/proyek/foto-31.jpg" alt={t.k44} loading="lazy" width={1200} height={800} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <span className="ubar" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
