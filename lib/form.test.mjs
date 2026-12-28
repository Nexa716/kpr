// Run: node lib/form.test.mjs
import assert from "node:assert/strict";
import { isWhatsApp, submitLead, validate, waMessage } from "./form.js";

for (const good of ["081234567890", "+62 812-3456-7890", "6285156778896", "+4917694859097", "+86 138 0013 8000"]) assert.ok(isWhatsApp(good), good);
for (const bad of ["12345", "4917694859097", "0212345678", "08abc4567890", "0812"]) assert.ok(!isWhatsApp(bad), bad);

const ok = { nama_lengkap: "A", kota: "Madiun", whatsapp: "081234567890", email: "a@b.co", profil_investor: "Perorangan", persetujuan: "ya" };
assert.deepEqual(validate(ok, "investor"), {});
assert.deepEqual(Object.keys(validate({}, "member")), ["nama_lengkap", "kota", "whatsapp", "email", "daftar_sebagai", "persetujuan"]);
assert.equal(validate({ ...ok, sumber_info: "Lainnya" }, "investor").sumber_info_lainnya, "required");
assert.equal(waMessage("member", { nama_lengkap: "A", media_promosi: ["TikTok", "Instagram"], pesan: "", persetujuan: "ya" }), "Halo KPR, saya ingin mendaftar membership.\n\nnama lengkap: A\nmedia promosi: TikTok, Instagram");
let sent;
globalThis.fetch = async (url, options) => ((sent = { url, ...options }), { ok: true });
await submitLead("member", ok);
assert.ok(sent.url.endsWith("/rest/v1/pendaftar") && sent.headers.apikey);
assert.deepEqual(JSON.parse(sent.body), { ...ok, jenis_form: "member" });
console.log("form checks passed");
