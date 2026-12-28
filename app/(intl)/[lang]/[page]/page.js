import MemberPage from "@/components/MemberPage";
import AboutPage from "@/components/pages/AboutPage";
import BusinessUnitsPage from "@/components/pages/BusinessUnitsPage";
import ContactPage from "@/components/pages/ContactPage";
import InvestorsPage from "@/components/pages/InvestorsPage";
import ProjectsPage from "@/components/pages/ProjectsPage";
import { routeMetadata } from "@/lib/metadata";

const PAGES = {
  about: ["about", AboutPage],
  "business-units": ["units", BusinessUnitsPage],
  projects: ["projects", ProjectsPage],
  investors: ["investors", InvestorsPage],
  partner: ["member", MemberPage],
  contact: ["contact", ContactPage],
};

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));

export async function generateMetadata({ params }) {
  const { lang, page } = await params;
  return routeMetadata(lang, PAGES[page][0]);
}

export default async function Page({ params }) {
  const { lang, page } = await params;
  const Content = PAGES[page][1];
  return <Content lang={lang} />;
}
