import InvestorsPage from "@/components/pages/InvestorsPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "investors");

export default function Page() {
  return <InvestorsPage lang="id" />;
}
