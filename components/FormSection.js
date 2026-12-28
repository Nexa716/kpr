import { textFor } from "@/lib/i18n";
import LeadForm from "@/components/LeadForm";

const HEADINGS = {
  investor: {
    id: ["Investor", "Tertarik berinvestasi? Tinggalkan data Anda.", "Isi singkat saja, tim kami akan menghubungi Anda untuk mengobrol lebih lanjut."],
    en: ["Investors", "Interested in investing? Leave us your details.", "It only takes a minute. Our team will get in touch to talk it through."],
  },
  member: {
    id: ["Pendaftaran", "Daftar sebagai member atau afiliator.", "Lengkapi data berikut, tim kami akan menghubungi Anda."],
    en: ["Registration", "Register as a member or affiliate.", "Fill in your details and our team will contact you."],
  },
};

export default function FormSection({ kind, lang }) {
  const [kicker, title, subtitle] = HEADINGS[kind][lang] ?? textFor(lang).formSection[kind];

  return (
    <section className="sec formsec" id={lang === "id" ? "daftar" : "register"}>
      <div className="wrap lead-wrap">
        <p className="kicker ukick reveal">{kicker}</p>
        <h2 className="mt-5 reveal">{title}</h2>
        <p className="mt-4 mb-8 reveal">{subtitle}</p>
        <LeadForm kind={kind} lang={lang} />
      </div>
    </section>
  );
}
