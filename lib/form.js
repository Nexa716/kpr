// Registrations are saved to Supabase, then handed to WhatsApp (the client screens them there).
// The publishable key is meant to be public: row level security only lets it insert.
export const FORM_CONFIG = {
  endpoint: "https://bcxnttensakkfzjnaktt.supabase.co/rest/v1/pendaftar",
  key: "sb_publishable_IAmKOJ388Ec1p6NjxEwyOg_fZfwn-FJ",
};

// Indonesian numbers in any form; numbers from abroad must start with + and the country code.
export const isWhatsApp = (value) => /^((\+?62|0)8\d{7,11}|\+(?!62)[1-9]\d{7,14})$/.test(value.replace(/[\s().-]/g, ""));
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Returns { field_name: errorKey } for every invalid field; an empty object means valid.
export function validate(data, kind) {
  const errors = {};
  const need = (name) => {
    if (!String(data[name] ?? "").trim()) errors[name] = "required";
  };
  ["nama_lengkap", "kota", "whatsapp", "email"].forEach(need);
  if (!errors.whatsapp && !isWhatsApp(data.whatsapp)) errors.whatsapp = "whatsapp";
  if (!errors.email && !isEmail(data.email.trim())) errors.email = "email";
  need(kind === "investor" ? "profil_investor" : "daftar_sebagai");
  if (data.sumber_info === "Lainnya") need("sumber_info_lainnya");
  if (!data.persetujuan) errors.persetujuan = "consent";
  return errors;
}

// The pre-filled WhatsApp message: one "Label: value" line per filled field.
export function waMessage(kind, data) {
  const title = kind === "investor" ? "Halo KPR, saya tertarik berinvestasi." : "Halo KPR, saya ingin mendaftar membership.";
  const lines = Object.entries(data)
    .filter(([name, value]) => name !== "persetujuan" && String(value).trim())
    .map(([name, value]) => `${name.replaceAll("_", " ")}: ${[].concat(value).join(", ")}`);
  return [title, "", ...lines].join("\n");
}

export async function submitLead(kind, data) {
  const response = await fetch(FORM_CONFIG.endpoint, {
    method: "POST",
    headers: { apikey: FORM_CONFIG.key, "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, jenis_form: kind }),
  });
  if (!response.ok) throw new Error(`Form endpoint answered ${response.status}`);
}
