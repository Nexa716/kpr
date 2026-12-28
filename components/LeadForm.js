"use client";

import { textFor } from "@/lib/i18n";
import { useState } from "react";
import { BUSINESS } from "@/lib/business";
import { submitLead, validate, waMessage } from "@/lib/form";
import { WHATSAPP_URL } from "@/lib/site";

// [value sent to the backend (always Indonesian, so stored data is consistent), English label]
const SOURCES = [["Instagram"], ["Facebook"], ["TikTok"], ["Google"], ["WhatsApp"], ["Teman/Kerabat", "Friends / family"], ["Website"], ["Lainnya", "Other"]];
const PROMO = [["Instagram"], ["TikTok"], ["Facebook"], ["WhatsApp/Komunitas", "WhatsApp / community"], ["Relasi langsung/Offline", "Direct contacts / offline"]];
const CHOICES = {
  investor: { name: "profil_investor", options: [["Perorangan", "Individual"], ["Perusahaan / Institusi / VC", "Company / Institution / VC"]] },
  member: { name: "daftar_sebagai", options: [["Member", "Member"], ["Afiliator", "Affiliate"]] },
};

const TEXT = {
  id: {
    name: "Nama Lengkap", city: { investor: "Kota / Alamat", member: "Kota" }, wa: "Nomor WhatsApp Aktif", email: "Alamat Email",
    choice: { investor: "Profil Investor", member: "Mendaftar sebagai" }, promo: "Media untuk promosi", source: "Tahu info dari mana",
    sourceInvestor: "Tahu info investasi ini dari mana", pick: "Pilih salah satu", other: "Sebutkan sumbernya", message: "Pesan atau Pertanyaan",
    optional: "opsional",
    consent: { investor: "Saya setuju data saya digunakan untuk keperluan komunikasi investasi.", member: "Saya setuju data saya digunakan untuk keperluan komunikasi pendaftaran." },
    submit: { investor: "Kirim Data", member: "Daftar Sekarang" }, sending: "Mengirim…", whatsapp: "Atau hubungi via WhatsApp",
    privacy: { investor: "Data Anda dijamin kerahasiaannya dan hanya digunakan untuk keperluan komunikasi investasi.", member: "Data Anda dijamin kerahasiaannya dan hanya digunakan untuk keperluan komunikasi pendaftaran." },
    success: "Terima kasih, data Anda sudah kami terima. Tim kami akan menghubungi Anda.",
    handoff: "Satu langkah lagi: kirim data Anda ke admin lewat WhatsApp.",
    saved: "Data Anda sudah kami terima. Tim kami akan menghubungi Anda. Mau diproses lebih cepat? Chat admin lewat WhatsApp.",
    sendTo: "Kirim ke admin", back: "Ubah data",
    errors: { required: "Bagian ini belum diisi.", whatsapp: "Nomor belum tepat. Contoh 0812 3456 7890, atau pakai +kode negara untuk nomor luar negeri.", email: "Format email belum tepat, contoh nama@domain.com.", consent: "Centang persetujuan ini dulu, ya." },
  },
  en: {
    name: "Full name", city: { investor: "City / Address", member: "City" }, wa: "Active WhatsApp number", email: "Email address",
    choice: { investor: "Investor profile", member: "Register as" }, promo: "Promotion channels", source: "How did you hear about us",
    sourceInvestor: "How did you hear about this investment", pick: "Choose one", other: "Please specify", message: "Message or question",
    optional: "optional",
    consent: { investor: "I agree that my data may be used to contact me about investment.", member: "I agree that my data may be used to contact me about my registration." },
    submit: { investor: "Send details", member: "Register now" }, sending: "Sending…", whatsapp: "Or reach us on WhatsApp",
    privacy: { investor: "Your data is kept confidential and only used for investment communication.", member: "Your data is kept confidential and only used for registration communication." },
    success: "Thank you, we have received your details. Our team will contact you.",
    handoff: "One more step: send your details to our admin on WhatsApp.",
    saved: "We have received your details and our team will contact you. Want it processed faster? Chat with our admin on WhatsApp.",
    sendTo: "Send to admin", back: "Edit details",
    errors: { required: "Please fill this in.", whatsapp: "Check the number, e.g. 0812 3456 7890, or +country code for numbers abroad.", email: "That email looks off, e.g. name@domain.com.", consent: "Please tick this box first." },
  },
};

export default function LeadForm({ kind, lang }) {
  const t = TEXT[lang] ?? textFor(lang).leadForm;
  const choice = CHOICES[kind];
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | handoff | done (bots only)
  const [source, setSource] = useState("");
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const label = ([value, en]) => (lang === "id" ? value : (textFor(lang).options?.[value] ?? en ?? value));

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    // a filled honeypot means a bot: pretend it worked and send nothing
    if (fields.get("website")) return setStatus("done");
    const data = Object.fromEntries(fields);
    delete data.website;
    if (kind === "member") data.media_promosi = fields.getAll("media_promosi");
    const found = validate(data, kind);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.elements[first]?.[0]?.focus?.() ?? form.elements[first]?.focus?.();
    setStatus("sending");
    // a failed save must not block the lead: WhatsApp still carries the same details
    // only claim "received" when the save really worked
    setSaved(await submitLead(kind, data).then(() => true, (error) => (console.error(error), false)));
    setMessage(waMessage(kind, data));
    setStatus("handoff");
  }

  if (status === "done") {
    return (
      <div className="lead-card lead-done" role="status">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="m7.5 12.5 3 3 6-6.5" />
        </svg>
        <p>{t.success}</p>
      </div>
    );
  }

  const error = (name) => errors[name] && <p className="lead-error" id={`${name}-error`}>{t.errors[errors[name]]}</p>;
  const aria = (name) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const input = (name, text, props) => (
    <div className="lead-field">
      <label htmlFor={name}>{text} <span aria-hidden="true">*</span></label>
      <input id={name} name={name} required {...props} {...aria(name)} />
      {error(name)}
    </div>
  );

  return (
    <>
    {status === "handoff" && (
      <div className="lead-card lead-done" role="status">
        <p>{saved ? t.saved : t.handoff}</p>
        {BUSINESS.registrationAdmins.map(([number], i) => (
          <a key={number} className={i ? "btn lead-wa" : "btn btn-cu"} href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
            {t.sendTo} Admin KPR {i + 1}
          </a>
        ))}
        <button type="button" className="lead-back" onClick={() => setStatus("idle")}>{t.back}</button>
      </div>
    )}
    <form className="lead-card" onSubmit={onSubmit} noValidate hidden={status === "handoff"}>
      {input("nama_lengkap", t.name, { autoComplete: "name" })}
      {input("kota", t.city[kind], { autoComplete: "address-level2" })}
      {input("whatsapp", t.wa, { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: t.placeholder ?? "0812 3456 7890" })}
      {input("email", t.email, { type: "email", autoComplete: "email" })}

      <fieldset className="lead-field" {...aria(choice.name)}>
        <legend>{t.choice[kind]} <span aria-hidden="true">*</span></legend>
        <div className="lead-choices">
          {choice.options.map((option) => (
            <label key={option[0]} className="lead-choice">
              <input type="radio" name={choice.name} value={option[0]} />
              <span>{label(option)}</span>
            </label>
          ))}
        </div>
        {error(choice.name)}
      </fieldset>

      {kind === "member" && (
        <fieldset className="lead-field">
          <legend>{t.promo}</legend>
          <div className="lead-checks">
            {PROMO.map((option) => (
              <label key={option[0]}>
                <input type="checkbox" name="media_promosi" value={option[0]} /> {label(option)}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="lead-field">
        <label htmlFor="sumber_info">{kind === "investor" ? t.sourceInvestor : t.source}</label>
        <select id="sumber_info" name="sumber_info" value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="">{t.pick}</option>
          {SOURCES.map((option) => (
            <option key={option[0]} value={option[0]}>{label(option)}</option>
          ))}
        </select>
      </div>
      {source === "Lainnya" && input("sumber_info_lainnya", t.other, { maxLength: 80 })}

      <div className="lead-field">
        <label htmlFor="pesan">{t.message} <small>({t.optional})</small></label>
        <textarea id="pesan" name="pesan" rows={4} maxLength={1000} />
      </div>

      <div className="lead-hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="lead-field">
        <label className="lead-consent">
          <input type="checkbox" name="persetujuan" value="ya" {...aria("persetujuan")} />
          <span>{t.consent[kind]}</span>
        </label>
        {error("persetujuan")}
      </div>

      <button type="submit" className="btn btn-cu" disabled={status === "sending"}>
        {status === "sending" && <span className="lead-spin" aria-hidden="true" />}
        {status === "sending" ? t.sending : t.submit[kind]}
      </button>
      <a className="btn lead-wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
      <p className="lead-privacy">{t.privacy[kind]}</p>
    </form>
    </>
  );
}
