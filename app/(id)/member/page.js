import MemberPage from "@/components/MemberPage";
import { pageMetadata } from "@/lib/metadata";

const title = "Daftar Member & Afiliator | CV. Karya Putra Ragil";
const description = "Daftar sebagai member atau afiliator CV. Karya Putra Ragil, kontraktor dan fabrikasi di Madiun, Jawa Timur. Isi data, tim kami akan menghubungi Anda.";

export const metadata = pageMetadata({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  locale: "id_ID",
  path: "/member",
  alternates: { id: "/member", en: "/en/partner", "x-default": "/member" },
});

export default function Page() {
  return <MemberPage lang="id" />;
}
