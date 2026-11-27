import SiteShell from "@/components/SiteShell";

export const viewport = { themeColor: "#1A1A1A", viewportFit: "cover" };

export default function IdLayout({ children }) {
  return <SiteShell lang="id">{children}</SiteShell>;
}
