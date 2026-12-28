import BusinessUnitsPage from "@/components/pages/BusinessUnitsPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "units");

export default function Page() {
  return <BusinessUnitsPage lang="id" />;
}
