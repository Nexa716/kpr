import "./admin.css";

export const metadata = { title: "Admin | CV. Karya Putra Ragil", robots: { index: false, follow: false } };
export const viewport = { themeColor: "#1A1A1A" };

export default function AdminLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
