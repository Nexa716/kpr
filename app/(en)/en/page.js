import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import HeroFacts from "@/components/HeroFacts";
import FactStrip from "@/components/FactStrip";
import UnitShowcase from "@/components/UnitShowcase";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contractor & Metal Fabrication in Madiun | Karya Putra Ragil",
  description: "Contractor and metal fabrication in Madiun, East Java since 2015: construction, welding, M&E, supply, rental, food & beverage, and tour & travel.",
  ogTitle: "Contractor & Metal Fabrication in Madiun | Karya Putra Ragil",
  ogDescription: "Contractor and metal fabrication in Madiun, East Java since 2015: construction, welding, M&E, supply, rental, food & beverage, and tour & travel.",
  locale: "en_US",
  path: "/en",
  alternates: { id: "/", en: "/en", "x-default": "/" },
});

export default function HomeEnPage() {
  return (
    <>
      <main>
        <section className="hero relative min-h-[100svh] flex items-end overflow-hidden">
          <Image data-parallax="" src="/images/f029f0c7-9a69-4392-bcbe-ce5308011fa2.png" alt="Workers welding a steel structure on a construction site at dusk" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "65% 50%", filter: "saturate(.8)" }} width={1376} height={768} sizes="(max-width: 767px) 150vw, 100vw" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(26,26,26,.95) 20%,rgba(26,26,26,.6) 60%,rgba(26,26,26,.35)),linear-gradient(0deg,#1A1A1A,transparent 45%)" }} />
          <div className="wrap relative w-full pb-24 pt-40">
            <span className="cu-rule reveal" />
            <p className="kicker reveal mt-6">
              <span className="kicker-co">CV. Karya Putra Ragil · </span>
              Madiun, East Java
            </p>
            <h1 className="mt-6 max-w-4xl hero-title" data-lines="">
              <span className="ln">
                <span style={{ transitionDelay: "0.15s" }}>{"Building"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.24s" }}>{"with"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.33s" }}>{"precision,"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.42s" }}><em>synergy</em></span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.51s" }}>{"in"}</span>
              </span>
              {" "}
              <span className="ln">
                <span style={{ transitionDelay: "0.60s" }}>{"expansion."}</span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg reveal">Firmly rooted in construction and metal fabrication, now expanding into trading, culinary, tour and travel.</p>
            <div className="hero-cta mt-10 flex flex-wrap gap-3 reveal">
              <Link href="/en/business-units" className="btn btn-cu">Explore Business Units →</Link>
              <Link href="/en/investors" className="btn btn-line">For Investors</Link>
            </div>
            <HeroFacts lang="en" />
          </div>
          <div className="scroll-ind" aria-hidden="true">
            <span />
          </div>
        </section>
        <FactStrip lang="en" />
        <section className="light sec">
          <div className="wrap grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 reveal">
              <p className="kicker">About Us</p>
              <h2 className="mt-5">
                {"Started as a welding workshop. "}
                <em>Expanded</em>
                {" into a multi-sector company."}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal">
              <p className="text-lg">CV. Karya Putra Ragil, a company established on 19 September 2015 and headquartered in Madiun, East Java.</p>
              <p className="mute mt-5">We serve government, private-sector and individual clients. Our foundation is simple: disciplined operations, careful risk management and partnerships we take seriously.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>19.09.2015</p>
                  <p className="mute text-sm mt-1">Date of establishment</p>
                </div>
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>Madiun</p>
                  <p className="mute text-sm mt-1">Headquarters, East Java</p>
                </div>
                <div className="border-t hair pt-5">
                  <p className="disp text-2xl" style={{ color: "var(--cu-hi)" }}>NIB</p>
                  <p className="mute text-sm mt-1">1239000211793</p>
                </div>
              </div>
              <Link href="/en/about" className="link inline-block mt-10">Company profile →</Link>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="uhead reveal">
              <div>
                <p className="kicker ukick">Business Units</p>
                <h2 className="mt-5">
                  {"One integrated business group with "}
                  <em>business pillars</em>
                  {" that work in synergy."}
                </h2>
              </div>
              <div className="uhead-r">
                <p className="mute">From construction and fabrication to materials trading, every KPR unit complements the others within one business ecosystem.</p>
                <div className="mt-5">
                  <Link href="/en/business-units" className="link">All units →</Link>
                </div>
              </div>
            </div>
            <UnitShowcase lang="en" />
            <div className="uall">
              <Link href="/en/business-units" className="btn btn-line">View all business units →</Link>
            </div>
          </div>
        </section>
        <section className="sec border-t hair">
          <div className="wrap">
            <div className="flex flex-wrap justify-between items-end gap-6 mb-12 reveal">
              <div>
                <p className="kicker">Projects</p>
                <h2 className="mt-5">Work by our team.</h2>
              </div>
              <Link href="/en/projects" className="link">View portfolio →</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 proj2">
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Canopy and white gate installed on a house" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Custom steel gate with wayang gunungan ornaments" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Dining space with wooden tables and pendant lamps" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
              <div className="photo aspect-[4/5] reveal">
                <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Steel frames and hollow sections in a metal fabrication workshop" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>
        <Faq page="home" lang="en" />
        <CtaSection lang="en" />
      </main>
    </>
  );
}
