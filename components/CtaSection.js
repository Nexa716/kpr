import Link from "next/link";
import { CONTACT, COPY, ROUTES, WHATSAPP_URL } from "@/lib/site";

export default function CtaSection({ lang }) {
  const { cta } = COPY[lang];
  const [before, emphasis, after] = cta.title;

  return (
    <section className="sec cta">
      <div className="wrap">
        <div className="cta-panel reveal">
          <span className="cta-rings" aria-hidden="true" />
          <div className="cta-copy">
            <p className="cta-kick">{cta.kicker}</p>
            <h2>
              {before}
              <em>{emphasis}</em>
              {after}
            </h2>
            <p>{cta.body}</p>
          </div>
          <div className="cta-actions">
            <Link href={ROUTES[lang][CONTACT]} className="btn btn-ink">
              {cta.button} <span className="arr">→</span>
            </Link>
            <a href={WHATSAPP_URL} className="btn btn-ink-line">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
                <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.5-2.5l.9-1-1-2z" />
              </svg>
              WhatsApp
            </a>
            <p className="cta-note">{cta.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
