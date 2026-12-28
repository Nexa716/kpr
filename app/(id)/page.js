import HomePage from "@/components/pages/HomePage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "home");

export default function Page() {
  return <HomePage lang="id" />;
}
