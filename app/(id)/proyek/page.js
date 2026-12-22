import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import ProjectGallery from "@/components/ProjectGallery";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Portofolio Proyek | CV. Karya Putra Ragil Madiun",
  description: "Portofolio pekerjaan CV. Karya Putra Ragil: fabrikasi logam, kanopi, pagar ornamen, interior komersial, dan sewa alat konstruksi.",
  ogTitle: "Portofolio Proyek | CV. Karya Putra Ragil Madiun",
  ogDescription: "Portofolio pekerjaan CV. Karya Putra Ragil: fabrikasi logam, kanopi, pagar ornamen, interior komersial, dan sewa alat konstruksi.",
  locale: "id_ID",
  path: "/proyek",
  alternates: { id: "/proyek", en: "/en/projects", "x-default": "/proyek" },
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("id", 3)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt="Rangka pagar besi tinggi dengan latar langit dan pohon kelapa" loading="eager" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">Proyek</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {"Rekam jejak teruji dan "}
              <em>terdiversifikasi.</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">Portofolio Operasional Lintas Sektor</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <ProjectGallery lang="id" />
          </div>
        </section>
        <CtaSection lang="id" />
      </main>
    </>
  );
}
