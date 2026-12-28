import AboutPage from "@/components/pages/AboutPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "about");

export default function Page() {
  return <AboutPage lang="id" />;
}
