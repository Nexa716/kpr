import { PROJECTS } from "@/lib/projects";
import { absoluteUrl, languageUrls } from "@/lib/seo";
import { LANGS, ROUTES } from "@/lib/site";

// No lastModified on purpose: a build date would claim every page changed on every deploy.
// The portfolio photos, so image search can find them. 3 = projects page in ROUTES.
const photos = PROJECTS.flatMap((group) => group.items.map(([file]) => absoluteUrl(`/images/${file}`)));

export default function sitemap() {
  return ROUTES.id.flatMap((_, i) => LANGS.map((lang) => ({ url: absoluteUrl(ROUTES[lang][i]), alternates: { languages: languageUrls(i) }, ...(i === 3 && { images: photos }) })));
}
