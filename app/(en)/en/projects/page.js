import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Project Portfolio | CV. Karya Putra Ragil Madiun",
  description: "Portfolio of CV. Karya Putra Ragil: metal fabrication, canopies, ornamental gates, commercial interiors and construction equipment rental.",
  ogTitle: "Project Portfolio | CV. Karya Putra Ragil Madiun",
  ogDescription: "Portfolio of CV. Karya Putra Ragil: metal fabrication, canopies, ornamental gates, commercial interiors and construction equipment rental.",
  locale: "en_US",
  path: "/en/projects",
  alternates: { id: "/proyek", en: "/en/projects", "x-default": "/proyek" },
});

export default function ProjectsEnPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", 3)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Tall steel gate frame against the sky and a palm tree" loading="eager" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Projects</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Our work, "}
              <em>as it stands.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Documentation of our team's work on site and in the workshop.</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="mb-12 reveal">
              <p className="mute text-sm">
                {"Major project case studies and client names: "}
                <span className="ph" data-nosnippet="">awaiting company data</span>
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/235b06ad-8fec-4c43-be0d-e81a56ed5c21.jpg" alt="Canopy and white gate installed on a house" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>{"Residential canopy & gate"}</span>
                  <span className="mute">Fabrication</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/aa82cfa7-12a9-4bbf-9150-cda609366d8f.jpg" alt="Custom steel gate with wayang gunungan ornaments" loading="lazy" width={1024} height={768} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Wayang-motif ornamental gate</span>
                  <span className="mute">Fabrication</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/7fc75f7a-3f4f-4490-82c0-fa9ca4c5f7f6.jpg" alt="Dining space with wooden tables and pendant lamps" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Commercial interior</span>
                  <span className="mute">Construction</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Tall steel gate frame against the sky and a palm tree" loading="lazy" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Custom steel gate</span>
                  <span className="mute">Fabrication</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/00f95fcb-2218-4a40-adce-4ae30716a14c.jpg" alt="Black residential steel fence with ornaments and a stone pillar" loading="lazy" width={716} height={716} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Residential gate</span>
                  <span className="mute">Fabrication</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/2197bb8c-56d0-44d7-98ce-32bf81c9e4bc.jpg" alt="Orange concrete mixer and scaffolding frames for equipment rental" loading="lazy" width={1024} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Rental equipment fleet</span>
                  <span className="mute">Rental</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
              <figure className="reveal">
                <div className="photo aspect-[4/5]">
                  <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt="Steel frames and hollow sections in a metal fabrication workshop" loading="lazy" width={2560} height={1438} sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
                <figcaption className="mt-4 flex justify-between gap-4 text-sm">
                  <span>Production workshop</span>
                  <span className="mute">Workshop</span>
                </figcaption>
                <p className="text-xs mt-1">
                  <span className="ph" data-nosnippet="">Location · year</span>
                </p>
              </figure>
            </div>
          </div>
        </section>
        <CtaSection lang="en" />
      </main>
    </>
  );
}
