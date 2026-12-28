import ProjectsPage from "@/components/pages/ProjectsPage";
import { routeMetadata } from "@/lib/metadata";

export const metadata = routeMetadata("id", "projects");

export default function Page() {
  return <ProjectsPage lang="id" />;
}
