import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import ProjectGallery from "@/components/ProjectGallery";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { textFor } from "@/lib/i18n";

export default function ProjectsPage({ lang }) {
  const t = textFor(lang).projects;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 3)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/cf6563f7-cfe0-420e-aeac-15ae6b12132d.jpg" alt={t.k1} loading="eager" width={819} height={1024} sizes="(max-width: 767px) 100vw, 50vw" />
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
            <ProjectGallery lang={lang} />
          </div>
        </section>
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
