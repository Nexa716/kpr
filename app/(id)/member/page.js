import MemberPage from "@/components/MemberPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "member");

export default function Page() {
  return <MemberPage lang="id" />;
}
