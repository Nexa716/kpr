"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LangSwitch from "@/components/LangSwitch";
import MobileMenu from "@/components/MobileMenu";
import { CONTACT, COPY, ROUTES } from "@/lib/site";

const DESKTOP = 1100;

export default function Header({ lang }) {
  const pathname = usePathname();
  const copy = COPY[lang];
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);

  const links = ROUTES[lang].map((href, i) => (
    <Link key={href} href={href} className={href === pathname ? "on" : ""}>
      {copy.nav[i]}
    </Link>
  )).slice(1, CONTACT); // the logo links home and the button links to contact

  useEffect(() => setOpen(false), [pathname]);

  // While the drawer is open: lock scrolling, keep keyboard focus inside it, then hand focus back.
  useEffect(() => {
    openRef.current = open;
    if (!open) return;
    const toggle = toggleRef.current;
    const behind = document.querySelectorAll("#hdr, main, footer, .tabbar");
    headerRef.current.classList.remove("hid");
    document.documentElement.classList.add("menu-open");
    behind.forEach((el) => (el.inert = true));
    closeRef.current.focus({ preventScroll: true });
    return () => {
      document.documentElement.classList.remove("menu-open");
      behind.forEach((el) => (el.inert = false));
      toggle.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= DESKTOP && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Solid background after scrolling; on small screens, hide while scrolling down.
  useEffect(() => {
    const header = headerRef.current;
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const stay = openRef.current || window.innerWidth >= DESKTOP;
      header.classList.toggle("scrolled", y > 40);
      if (!stay && y > 120 && y > lastY + 4) header.classList.add("hid");
      else if (stay || y < lastY - 4 || y <= 120) header.classList.remove("hid");
      lastY = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <>
      <header ref={headerRef} id="hdr" className="fixed top-0 inset-x-0 z-50 border-b" style={{ borderColor: "transparent" }}>
        <div className="wrap h-20 flex items-center justify-between gap-6">
          <Link href={ROUTES[lang][0]} className="brand flex items-center gap-3" aria-label="Karya Putra Ragil">
            <Image src="/images/logo-mark.png" alt="" width={230} height={240} className="brand-logo" loading="eager" sizes="52px" />
            <span className="brand-name">
              KARYA PUTRA RAGIL
              <br />
              <span className="mute">EST. 2015</span>
            </span>
          </Link>
          <nav className="nav dnav gap-8" aria-label="Main">{links}</nav>
          <div className="dnav items-center gap-6">
            <LangSwitch lang={lang} compact />
            <Link href={ROUTES[lang][CONTACT]} className="btn btn-line" style={{ padding: ".6rem 1.1rem" }}>
              {copy.contactButton}
            </Link>
          </div>
          <div className="mnav items-center">
            <LangSwitch lang={lang} compact />
            <Link href={ROUTES[lang][CONTACT]} className="btn btn-line mnav-cta">
              {copy.contactButton}
            </Link>
            <button ref={toggleRef} type="button" id="mb" aria-label="Menu" aria-expanded={open} aria-controls="mm" className="mbtn menu-toggle" onClick={() => setOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu lang={lang} pathname={pathname} open={open} onClose={() => setOpen(false)} closeRef={closeRef} />
    </>
  );
}
