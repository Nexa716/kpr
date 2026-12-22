import Image from "next/image";
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
import Hours from "@/components/Hours";
import Pin from "@/components/Pin";
import { BUSINESS } from "@/lib/business";
import { COPY, ROUTES, WHATSAPP_URL } from "@/lib/site";

export default function Footer({ lang }) {
  const copy = COPY[lang];
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <footer>
      <div className="wrap ft">
        <div className="ft-brand">
          <Link href={ROUTES[lang][0]} className="ft-logo">
            <Image src="/images/logo-mark.png" alt="" width={230} height={240} sizes="56px" />
            <span>
              CV. KARYA PUTRA RAGIL
              <small>EST. 2015</small>
            </span>
          </Link>
          <p>{copy.footerAbout}</p>
        </div>

        <nav aria-label={copy.footerNav}>
          <p className="ft-title">{copy.footerNav}</p>
          <ul className="ft-links">
            {ROUTES[lang].map((href, i) => (
              <li key={href}>
                <Link href={href}>{copy.nav[i]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="ft-title">{copy.footerContact}</p>
          <div className="ft-actions">
            <a className="ft-action ft-action-main" href={WHATSAPP_URL} {...external}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
              </svg>
              <span>
                WhatsApp
                <small>{lang === "id" ? "Chat dengan admin" : "Chat with our admin"}</small>
              </span>
            </a>
            <a className="ft-action" href={`https://www.instagram.com/${BUSINESS.instagram}/`} {...external}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17" cy="7" r="0.6" />
              </svg>
              <span>
                Instagram
                <small>@{BUSINESS.instagram}</small>
              </span>
            </a>
            <a className="ft-action" href={BUSINESS.mapsUrl} {...external}>
              <Pin />
              <span>
                {lang === "id" ? "Lihat lokasi" : "View location"}
                <small>{BUSINESS.streetAddress || BUSINESS.region[lang]}</small>
              </span>
            </a>
          </div>
          <p className="ft-title ft-hours-title">{lang === "id" ? "Jam operasional" : "Opening hours"}</p>
          <Hours lang={lang} className="ft-hours" />
        </div>
      </div>

      <div className="wrap ft-bottom">
        <p>© {new Date().getFullYear()} CV. Karya Putra Ragil</p>
        <LangSwitch lang={lang} />
      </div>
    </footer>
  );
}
