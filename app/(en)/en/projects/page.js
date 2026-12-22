import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import ProjectGallery from "@/components/ProjectGallery";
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
              {"A proven and "}
              <em>diversified track record.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Cross-Sector Operational Portfolio</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <ProjectGallery lang="en" />
          </div>
        </section>
        <CtaSection lang="en" />
      </main>
    </>
  );
}
