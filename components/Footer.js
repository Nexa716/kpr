import Image from "next/image";
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
import { COPY, ROUTES, WHATSAPP_URL } from "@/lib/site";

export default function Footer({ lang }) {
  const copy = COPY[lang];

  return (
    <footer className="border-t hair">
      <div className="wrap py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image src="/images/logo-full.png" alt="CV. Karya Putra Ragil" width={600} height={439} className="footer-logo" sizes="220px" />
          <p className="mute mt-4 max-w-sm text-sm">{copy.footerAbout}</p>
        </div>
        <div className="md:col-span-3">
          <p className="kicker mb-5">{copy.footerNav}</p>
          <div className="nav flex flex-col gap-3">
            {ROUTES[lang].map((href, i) => (
              <Link key={href} href={href}>{copy.nav[i]}</Link>
            ))}
          </div>
        </div>
        <div className="md:col-span-4">
          <p className="kicker mb-5">{copy.footerContact}</p>
          <p className="text-sm mute">{copy.address}</p>
          <p className="text-sm mt-4">
            <a className="cu" href={WHATSAPP_URL}>+62 851 5677 8896</a>
          </p>
          <p className="text-sm mute">{copy.hours}</p>
        </div>
      </div>
      <div className="border-t hair">
        <div className="wrap py-6 flex flex-col sm:flex-row gap-4 justify-between text-xs mute">
          <p>© {new Date().getFullYear()} CV. Karya Putra Ragil · NIB 1239000211793</p>
          <LangSwitch lang={lang} />
        </div>
      </div>
    </footer>
  );
}
