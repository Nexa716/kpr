import Link from "next/link";
import Image from "next/image";
import AboutStory from "@/components/AboutStory";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { textFor } from "@/lib/i18n";
import { ROUTES } from "@/lib/site";

export default function AboutPage({ lang }) {
  const t = textFor(lang).about;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 1)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt={t.k1} loading="eager" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{t.k2}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {t.k3}
              <em>{t.k4}</em>
              {" (end-to-end execution)."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">{t.k5}</p>
          </div>
        </section>
        <AboutStory lang={lang} />
        <section className="light sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal">
              <p className="kicker">{t.k6}</p>
              <p className="disp text-2xl md:text-3xl mt-6" style={{ lineHeight: "1.3" }}>{t.k7}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="kicker mb-4">{t.k8}</p>
              <ul>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">01</span>
                  <span className="mute">{t.k9}</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">02</span>
                  <span className="mute">{t.k10}</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">03</span>
                  <span className="mute">{t.k11}</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">04</span>
                  <span className="mute">{t.k12}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 reveal">
              <p className="kicker">{t.k13}</p>
              <h2 className="mt-5">{t.k14}</h2>
            </div>
            <dl className="legal lg:col-span-8 reveal">
              <div>
                <dt>{t.k15}</dt>
                <dd>CV. Karya Putra Ragil</dd>
              </div>
              <div>
                <dt>{t.k16}</dt>
                <dd>19 September 2015</dd>
              </div>
              <div>
                <dt>{t.k17}</dt>
                <dd>{t.k18}</dd>
              </div>
              <div>
                <dt>{t.k19}</dt>
                <dd><Link href={ROUTES[lang][4] + "#legalitas"} className="link">{t.k20}</Link></dd>
              </div>
              <div>
                <dt>{t.k21}</dt>
                <dd>{t.k22}</dd>
              </div>
            </dl>
          </div>
        </section>
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
