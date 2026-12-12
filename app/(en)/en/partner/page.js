import MemberPage from "@/components/MemberPage";
import { pageMetadata } from "@/lib/metadata";

const title = "Become a Member or Affiliate | CV. Karya Putra Ragil";
const description = "Register as a member or affiliate of CV. Karya Putra Ragil, contractor and fabrication in Madiun, East Java. Send your details and our team will call.";

export const metadata = pageMetadata({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  locale: "en_US",
  path: "/en/partner",
  alternates: { id: "/member", en: "/en/partner", "x-default": "/member" },
});

export default function Page() {
  return <MemberPage lang="en" />;
}
