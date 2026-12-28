import ContactPage from "@/components/pages/ContactPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "contact");

export default function Page() {
  return <ContactPage lang="id" />;
}
