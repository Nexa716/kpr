"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { alternatePath } from "@/lib/site";

export default function LangSwitch({ lang }) {
  const pathname = usePathname();
  const item = (code) => (
    <Link href={alternatePath(pathname, code)} hrefLang={code} data-setlang={code} className={code === lang ? "on" : ""}>
      {code.toUpperCase()}
    </Link>
  );

  return (
    <div className="lang flex items-center gap-2">
      {item("id")}
      <span className="mute">|</span>
      {item("en")}
    </div>
  );
}
