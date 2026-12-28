import SiteShell from "@/components/SiteShell";
import { LANGS } from "@/lib/site";

export const viewport = { themeColor: "#1A1A1A", viewportFit: "cover" };
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.slice(1).map((lang) => ({ lang }));

export default async function IntlLayout({ children, params }) {
  const { lang } = await params;
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
