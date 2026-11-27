import { SITE_URL } from "@/lib/seo";

// Everyone may crawl, including search engines and AI crawlers: the goal is visibility.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
