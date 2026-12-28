import { absoluteUrl, languageUrls } from "@/lib/seo";
import { LANGS, ROUTES } from "@/lib/site";

// No lastModified on purpose: a build date would claim every page changed on every deploy.
export default function sitemap() {
  return ROUTES.id.flatMap((_, i) => LANGS.map((lang) => ({ url: absoluteUrl(ROUTES[lang][i]), alternates: { languages: languageUrls(i) } })));
}
