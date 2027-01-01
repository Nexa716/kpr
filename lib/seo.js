import { LANGS, ROUTES } from "@/lib/site";

// Production address, with www: Vercel redirects the bare domain here. Canonical URLs, the sitemap and structured data all come from it.
export const SITE_URL = "https://www.karyaputraragil.com";

export const absoluteUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// Every page as { language: path }, plus x-default, as absolute URLs.
export const languageUrls = (index) => ({
  ...Object.fromEntries(LANGS.map((lang) => [lang, absoluteUrl(ROUTES[lang][index])])),
  "x-default": absoluteUrl(ROUTES.id[index]),
});
