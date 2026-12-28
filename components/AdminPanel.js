"use client";

import { useEffect, useState } from "react";
import { FORM_CONFIG } from "@/lib/form";

const API = new URL(FORM_CONFIG.endpoint).origin;
const TOKEN = "kpr-admin-token";
const TABS = [["", "Semua"], ["member", "Member"], ["investor", "Investor"]];

const waLink = (number) => `https://wa.me/${number.replace(/\D/g, "").replace(/^0/, "62")}`;
const when = (iso) => new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

export default function AdminPanel() {
  const [token, setToken] = useState(null);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => setToken(sessionStorage.getItem(TOKEN)), []);
  useEffect(() => { if (token) load(token); }, [token]);

  function logout(message = "") {
    sessionStorage.removeItem(TOKEN);
    setToken(null);
    setRows(null);
    setError(message);
  }

  async function load(accessToken) {
    setError("");
    try {
      // shortcut: newest 1000 rows only (Supabase's default cap), add paging when the list gets close
      const res = await fetch(`${FORM_CONFIG.endpoint}?select=*&order=created_at.desc`, {
        headers: { apikey: FORM_CONFIG.key, Authorization: `Bearer ${accessToken}` },
      });
      if (res.status === 401) return logout("Sesi habis, silakan masuk lagi.");
      if (!res.ok) throw new Error(res.status);
      setRows(await res.json());
    } catch {
      setError("Data gagal dimuat. Tekan Muat ulang.");
    }
  }

  async function login(event) {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setError("");
    try {
      const res = await fetch(`${API}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: FORM_CONFIG.key, "Content-Type": "application/json" },
        body,
      });
      const data = await res.json();
      if (!res.ok) return setError("Email atau password salah.");
      // the database enforces this too; checking here avoids a confusing empty list
      if (data.user?.app_metadata?.role !== "admin") return setError("Akun ini bukan admin.");
      sessionStorage.setItem(TOKEN, data.access_token);
      setToken(data.access_token);
    } catch {
      setError("Tidak bisa terhubung. Cek internet lalu coba lagi.");
    }
  }

  const alert = error && <p className="error" role="alert">{error}</p>;

  if (!token) {
    return (
      <main className="login">
        <form className="box" onSubmit={login}>
          <img src="/images/logo-mark.png" alt="" />
          <h1>Admin KPR</h1>
          <label>Email<input name="email" type="email" autoComplete="username" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
          {alert}
          <button className="primary">Masuk</button>
        </form>
      </main>
    );
  }

  const needle = query.trim().toLowerCase();
  const shown = (rows ?? []).filter(
    (row) => (!tab || row.jenis_form === tab) && `${row.nama_lengkap} ${row.kota} ${row.whatsapp} ${row.email}`.toLowerCase().includes(needle),
  );

  return (
    <>
      <header>
        <strong>Admin KPR</strong>
        <button onClick={() => load(token)}>Muat ulang</button>
        <button onClick={() => logout()}>Keluar</button>
      </header>
      <main className="list">
        <div className="stats">
          {TABS.map(([value, label]) => (
            <button key={label} aria-pressed={tab === value} onClick={() => setTab(value)}>
              <b>{(rows ?? []).filter((row) => !value || row.jenis_form === value).length}</b>
              {label}
            </button>
          ))}
        </div>
        <input type="search" aria-label="Cari pendaftar" placeholder="Cari nama, kota, nomor, atau email" value={query} onChange={(e) => setQuery(e.target.value)} />
        {alert}
        {!rows && !error && <p>Memuat…</p>}
        {rows && !shown.length && <p>Belum ada pendaftar.</p>}
        <div className="cards">
          {shown.map((row) => (
            <article key={row.id} className="box">
              <span className="tag">{row.daftar_sebagai || row.profil_investor || row.jenis_form}</span>
              <h2>{row.nama_lengkap}</h2>
              <p className="meta">{row.kota} · {when(row.created_at)}</p>
              <dl>
                {[["WhatsApp", row.whatsapp], ["Email", row.email], ["Promosi", row.media_promosi?.join(", ")], ["Tahu dari", row.sumber_info_lainnya || row.sumber_info], ["Pesan", row.pesan]]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
              </dl>
              <a className="primary" href={waLink(row.whatsapp)} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
