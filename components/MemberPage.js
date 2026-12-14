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
    stepsKicker: "Cara bergabung", stepsTitle: "Tiga langkah sederhana.",
    steps: [["Daftar", "Isi formulir pendaftaran di halaman ini."], ["Dihubungi tim kami", "Tim kami menghubungi Anda untuk menjelaskan detailnya."], ["Mulai bergabung", "Setelah sepakat, Anda mulai bergabung bersama kami."]],
    perksKicker: "Manfaat", perksTitle: "Yang Anda dapatkan.",
    perks: [["Member: potongan harga", "Harga khusus member, berbeda dengan konsumen umum."], ["Member: kesempatan hadiah", "Berkesempatan mendapat hadiah dari total pembelian Anda."], ["Afiliator: memasarkan", "Bergabung memasarkan produk dan layanan yang kami jual."], ["Afiliator: penghasilan", "Mendapat penghasilan dari barang yang Anda jual, seperti program afiliasi pada umumnya."]],
    note: "Skema dan manfaat lengkap dijelaskan tim kami setelah pendaftaran.",
  },
  en: {
    kicker: "Member & Affiliate",
    title: ["Grow with us as a ", "member or affiliate."],
    lead: "Register, and our team will explain how to join and work with us.",
    alt: "Steel frames and hollow sections in CV. Karya Putra Ragil's fabrication workshop",
    stepsKicker: "How to join", stepsTitle: "Three simple steps.",
    steps: [["Register", "Fill in the registration form on this page."], ["Our team contacts you", "We get in touch to explain the details."], ["Start joining", "Once agreed, you start working with us."]],
    perksKicker: "Benefits", perksTitle: "What you get.",
    perks: [["Member: discounts", "Member pricing that differs from the public price."], ["Member: rewards", "A chance to win rewards based on your total purchases."], ["Affiliate: promote", "Join in marketing the products and services we sell."], ["Affiliate: earn", "Earn from the items you sell, as in a typical affiliate programme."]],
    note: "Full scheme and benefits are explained by our team after registration.",
  },
};

function Cards({ kicker, title, items, grid = "", children }) {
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
        {children}
      </div>
    </section>
  );
}

export default function MemberPage({ lang }) {
  const c = COPY[lang];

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
        <Cards kicker={c.stepsKicker} title={c.stepsTitle} items={c.steps} />
        <Cards kicker={c.perksKicker} title={c.perksTitle} items={c.perks} grid="perks2">
          <p className="mt-8 reveal">{c.note}</p>
        </Cards>
        <FormSection kind="member" lang={lang} />
        <CtaSection lang={lang} />
      </main>
    </>
  );
}
