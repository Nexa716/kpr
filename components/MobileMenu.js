import { textFor } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
import NavIcon from "@/components/NavIcons";
import Hours from "@/components/Hours";
import { BUSINESS } from "@/lib/business";
import { COPY, ROUTES, WHATSAPP_URL } from "@/lib/site";

const TEXT = {
  id: { title: "Menu", close: "Tutup menu", chat: "Chat via WhatsApp" },
  en: { title: "Menu", close: "Close menu", chat: "Chat on WhatsApp" },
};

// Slide-in drawer for phones and tablets. Open state is owned by Header.
export default function MobileMenu({ lang, pathname, open, onClose, closeRef }) {
  const copy = COPY[lang];
  const text = TEXT[lang] ?? textFor(lang).drawer;

  return (
    <div className={open ? "drawer-root open" : "drawer-root"} inert={!open} data-nosnippet="">
      <div className="drawer-scrim" onClick={onClose} aria-hidden="true" />
      <div id="mm" className="drawer" role="dialog" aria-modal="true" aria-label={text.title}>
        <div className="drawer-head">
          <Image src="/images/logo-mark.png" alt="" width={230} height={240} className="drawer-logo" sizes="44px" />
          <p className="drawer-brand">
            KARYA PUTRA RAGIL
            <span>EST. 2015</span>
          </p>
          <button type="button" ref={closeRef} className="drawer-close" aria-label={text.close} onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Main">
          {ROUTES[lang].map((href, i) => {
            const active = href === pathname;
            return (
              <Link key={href} href={href} className={active ? "on" : ""} aria-current={active ? "page" : undefined} onClick={onClose} style={{ "--i": i }}>
                <span className="drawer-ico">
                  <NavIcon route={i} />
                </span>
                <span className="drawer-label">{copy.nav[i]}</span>
                <span className="drawer-arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </nav>

        <div className="drawer-foot">
          <LangSwitch lang={lang} />
          <a href={WHATSAPP_URL} className="btn btn-cu drawer-chat">{text.chat}</a>
          <Hours lang={lang} className="ft-hours" />
        </div>
      </div>
    </div>
  );
}
