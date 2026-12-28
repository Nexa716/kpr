import HomePage from "@/components/pages/HomePage";
import { routeMetadata } from "@/lib/metadata";

export const generateMetadata = async ({ params }) => routeMetadata((await params).lang, "home");

export default async function Page({ params }) {
  return <HomePage lang={(await params).lang} />;
}
