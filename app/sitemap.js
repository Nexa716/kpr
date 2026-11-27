import { PAGE_PAIRS, absoluteUrl } from "@/lib/seo";

// No lastModified on purpose: a build date would claim every page changed on every deploy.
export default function sitemap() {
  return PAGE_PAIRS.flatMap(([id, en]) => {
    const languages = { id: absoluteUrl(id), en: absoluteUrl(en), "x-default": absoluteUrl(id) };
    return [id, en].map((path) => ({ url: absoluteUrl(path), alternates: { languages } }));
  });
}
