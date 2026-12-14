// With an empty endpoint, registrations are handed to WhatsApp (the client screens them there).
// Fill the endpoint later to POST them to a backend instead.
export const FORM_CONFIG = {
  endpoint: "",
  email: "cvkaryaputraragilofficial1@gmail.com",
};

export const isWhatsApp = (value) => /^(\+?62|0)8\d{7,11}$/.test(value.replace(/[\s().-]/g, ""));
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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, jenis_form: kind, email_tujuan: FORM_CONFIG.email }),
  });
  if (!response.ok) throw new Error(`Form endpoint answered ${response.status}`);
}
