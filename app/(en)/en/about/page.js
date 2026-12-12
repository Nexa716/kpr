import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About CV. Karya Putra Ragil: Profile & Legal Standing",
  description: "Profile of CV. Karya Putra Ragil in Madiun, East Java: founded 19 September 2015, with its vision, mission and legal standing.",
  ogTitle: "About CV. Karya Putra Ragil: Profile & Legal Standing",
  ogDescription: "Profile of CV. Karya Putra Ragil in Madiun, East Java: founded 19 September 2015, with its vision, mission and legal standing.",
  locale: "en_US",
  path: "/en/about",
  alternates: { id: "/tentang", en: "/en/about", "x-default": "/tentang" },
});

export default function AboutEnPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", 1)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Steel frames and hollow sections in a metal fabrication workshop" loading="eager" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">About Us</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"A company built "}
              <em>steadily, carefully</em>
              {" and responsibly."}
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Since 2015 we have grown from construction and metal fabrication into a group with several lines of business.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 reveal">
              <p className="text-xl ">CV. Karya Putra Ragil is the successor to PT. Karya Putra Ragil. We were established on 19 September 2015 and are headquartered in Madiun, East Java.</p>
              <p className="mute mt-6">We deliver construction projects from planning through execution, for both buildings and civil works. Our responsibility does not end at handover.</p>
              <p className="mute mt-6">We work alongside material suppliers, subcontractors, banks and clients. These partnerships are what allow us to keep growing.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 asym reveal">
              <div className="photo asym-a aspect-[4/5]">
                <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Custom steel gate with wayang gunungan ornaments" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo asym-b aspect-square">
                <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Steel frames and hollow sections in a metal fabrication workshop" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>
        <section className="light sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal">
              <p className="kicker">Vision</p>
              <p className="disp text-2xl md:text-3xl mt-6" style={{ lineHeight: "1.3" }}>To become one of the leading companies through human capital development, technology management and sound governance.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="kicker mb-4">Mission</p>
              <ul>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">01</span>
                  <span className="mute">Strengthen our competitiveness through service, workforce training, a productive workplace and occupational health and safety.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">02</span>
                  <span className="mute">Align management and employees around the values of the company.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">03</span>
                  <span className="mute">Apply prudence and Good Corporate Governance to every decision.</span>
                </li>
                <li className="border-t hair py-5 grid grid-cols-[3rem_1fr]">
                  <span className="num">04</span>
                  <span className="mute">Build partnerships at national and international level.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 reveal">
              <p className="kicker">Legal Standing</p>
              <h2 className="mt-5">Registered and fully licensed.</h2>
            </div>
            <dl className="legal lg:col-span-8 reveal">
              <div>
                <dt>Company name</dt>
                <dd>CV. Karya Putra Ragil</dd>
              </div>
              <div>
                <dt>Established</dt>
                <dd>19 September 2015</dd>
              </div>
              <div>
                <dt>Business scope</dt>
                <dd>Contracting, trading, construction equipment rental, services and supply</dd>
              </div>
              <div>
                <dt>Notary</dt>
                <dd>Dian Nuryanti, S.E., S.H., M.Kn</dd>
              </div>
              <div>
                <dt>Deed number</dt>
                <dd>AHU-00483.AH.02.01 TH 2018, dated 19 November 2018</dd>
              </div>
              <div>
                <dt>Ministry of Law and Human Rights decree</dt>
                <dd>AHU-0011956-AH.01.14 of 2021</dd>
              </div>
              <div>
                <dt>Business ID (NIB)</dt>
                <dd>1239000211793</dd>
              </div>
              <div>
                <dt>Registered address</dt>
                <dd>Tileng Village RT 001/RW 001, Dagangan, Madiun, East Java 63172, Indonesia</dd>
              </div>
              <div>
                <dt>Sector certification</dt>
                <dd>
                  <span className="ph" data-nosnippet="">SBU / construction certificate number</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <CtaSection lang="en" />
      </main>
    </>
  );
}
