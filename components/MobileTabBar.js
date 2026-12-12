"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavIcon from "@/components/NavIcons";
import { ROUTES } from "@/lib/site";

const LABELS = {
  id: ["Beranda", "Unit", "Proyek", "Investor", "Kontak"],
  en: ["Home", "Units", "Projects", "Investors", "Contact"],
};

// Indexes into ROUTES; "About" lives in the drawer menu.
const TABS = [0, 2, 3, 4, 6];

export default function MobileTabBar({ lang }) {
  const pathname = usePathname();

  return (
    <nav className="tabbar" aria-label={lang === "id" ? "Navigasi cepat" : "Quick navigation"}>
      {TABS.map((route, i) => {
        const href = ROUTES[lang][route];
        const active = href === pathname;
        return (
          <Link key={href} href={href} className={active ? "on" : ""} aria-current={active ? "page" : undefined}>
            <NavIcon route={route} />
            <span>{LABELS[lang][i]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
