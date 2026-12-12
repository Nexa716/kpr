import Image from "next/image";
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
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
          <a className="ft-pin" href={BUSINESS.mapsUrl} {...external}>
            <Pin /> {BUSINESS.shortLocation[lang]}
          </a>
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
                <small>+62 851 5677 8896</small>
              </span>
            </a>
            <a className="ft-action" href={BUSINESS.mapsUrl} {...external}>
              <Pin />
              <span>
                {lang === "id" ? "Lihat lokasi" : "View location"}
                <small>{BUSINESS.region[lang]}</small>
              </span>
            </a>
          </div>
          {BUSINESS.streetAddress && <p className="ft-note">{BUSINESS.streetAddress}</p>}
          {BUSINESS.openingHours[lang] && <p className="ft-note">{BUSINESS.openingHours[lang]}</p>}
        </div>
      </div>

      <div className="wrap ft-bottom">
        <p>© {new Date().getFullYear()} CV. Karya Putra Ragil · NIB 1239000211793</p>
        <LangSwitch lang={lang} />
      </div>
    </footer>
  );
}
