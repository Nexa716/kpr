import { ROUTES } from "@/lib/site";

// Production address. Canonical URLs, the sitemap and structured data all come from here.
export const SITE_URL = "https://karyaputraragil.com";

export const absoluteUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// [Indonesian path, English path] for every page.
export const PAGE_PAIRS = ROUTES.id.map((path, i) => [path, ROUTES.en[i]]);
