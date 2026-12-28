import { textFor } from "@/lib/i18n";
import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import FormSection from "@/components/FormSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

const COPY = {
  id: {
    kicker: "Member & Afiliator",
    title: ["Tumbuh bersama kami sebagai ", "member atau afiliator."],
    lead: "Daftarkan diri Anda, lalu tim kami akan menjelaskan cara bergabung dan bekerja bersama.",
    alt: "Rangka dan besi hollow di workshop fabrikasi CV. Karya Putra Ragil",
    stepsKicker: "Cara bergabung", stepsTitle: "Empat langkah sederhana.",
    steps: [["Daftar", "Isi formulir pendaftaran di halaman ini."], ["Dihubungi tim kami", "Tim kami menghubungi Anda untuk menjelaskan detailnya."], ["Mulai bergabung", "Setelah sepakat, Anda mulai bergabung bersama kami."], ["Selamat bergabung", "Selamat bergabung di keluarga besar CV. Karya Putra Ragil. Rasakan manfaat dan keuntungan bergabung bersama kami."]],
    perksTitle: "Manfaat bergabung.",
    note: "Manfaat dan keuntungan untuk member maupun afiliator bisa Anda tanyakan saat mendaftar.",
  },
  en: {
    kicker: "Member & Affiliate",
    title: ["Grow with us as a ", "member or affiliate."],
    lead: "Register, and our team will explain how to join and work with us.",
    alt: "Steel frames and hollow sections in CV. Karya Putra Ragil's fabrication workshop",
    stepsKicker: "How to join", stepsTitle: "Four simple steps.",
    steps: [["Register", "Fill in the registration form on this page."], ["Our team contacts you", "We get in touch to explain the details."], ["Start joining", "Once agreed, you start working with us."], ["Welcome aboard", "Welcome to the CV. Karya Putra Ragil family. Enjoy the benefits and advantages of joining us."]],
    perksTitle: "Member benefits.",
    note: "Ask us about member and affiliate benefits when you register.",
  },
};

function Cards({ kicker, title, items, grid = "" }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="reveal mb-10">
          <p className="kicker ukick">{kicker}</p>
          <h2 className="mt-5">{title}</h2>
        </div>
        <div className={`ugrid icards ${grid}`}>
          {items.map(([name, text], i) => (
            <div key={name} className="ucard reveal">
              <div className="ucard-body">
                <span className="unum">{`0${i + 1}`}</span>
                <h3 className="uname">{name}</h3>
                <p className="udesc">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MemberPage({ lang }) {
  const c = COPY[lang] ?? textFor(lang).member;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, 5)} />
      <main>
        <section className="hero-sub">
          <div className="bg">
            <Image src="/images/27f67b10-2590-4507-b476-5b2c6f15793a.jpg" alt={c.alt} loading="eager" width={2560} height={1438} sizes="100vw" />
          </div>
          <div className="wrap relative">
            <p className="kicker reveal">{c.kicker}</p>
            <h1 className="mt-6 max-w-4xl reveal">
              {c.title[0]}
              <em>{c.title[1]}</em>
            </h1>
            <p className="mute mt-6 max-w-2xl text-lg reveal">{c.lead}</p>
          </div>
        </section>
        <Cards kicker={c.stepsKicker} title={c.stepsTitle} items={c.steps} grid="perks2" />
        <section className="sec">
          <div className="wrap reveal">
            <h2>{c.perksTitle}</h2>
            <p className="mt-5 max-w-2xl text-lg">{c.note}</p>
          </div>
        </section>
        <FormSection kind="member" lang={lang} />
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
