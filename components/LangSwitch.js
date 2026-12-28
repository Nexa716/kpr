"use client";

import { textFor } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS, alternatePath } from "@/lib/site";

// `compact` (header) is a native menu; elsewhere plain links, which search engines can follow.
export default function LangSwitch({ lang, compact }) {
  const pathname = usePathname();

  if (compact) {
    const choose = (event) => {
      const code = event.target.value;
      try {
        localStorage.setItem("kpr-lang", code);
      } catch {}
      window.location.assign(alternatePath(pathname, code));
    };
    return (
      <select className="lang-select" value={lang} onChange={choose} aria-label={textFor(lang).ui.language}>
        {LANGS.map((code) => (
          <option key={code} value={code}>{code.toUpperCase()}</option>
        ))}
      </select>
    );
  }

  return (
    <div className="lang flex items-center gap-2">
      {LANGS.map((code, i) => [
        i > 0 && <span key={`sep-${code}`} className="mute">|</span>,
        <Link key={code} href={alternatePath(pathname, code)} hrefLang={code} data-setlang={code} className={code === lang ? "on" : ""}>
          {code.toUpperCase()}
        </Link>,
      ])}
    </div>
  );
}
