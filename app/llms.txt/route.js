import { UNITS } from "@/components/UnitShowcase";
import { BUSINESS } from "@/lib/business";
import { FAQ } from "@/lib/faq";
import { textFor } from "@/lib/i18n";
import { PAGE_KEYS } from "@/lib/metadata";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { COPY, ROUTES } from "@/lib/site";

// Plain-text summary for AI assistants (format: llmstxt.org), built from the same data as the pages.
export const dynamic = "force-static";

const description = (lang, page) => (page === "member" ? textFor(lang).memberMeta : textFor(lang)[page].meta).description;
const pageList = (lang) => PAGE_KEYS.map((page, i) => `- [${COPY[lang].nav[i]}](${absoluteUrl(ROUTES[lang][i])}): ${description(lang, page)}`);

export function GET() {
  const text = [
    "# CV. Karya Putra Ragil",
    "",
    `> ${description("id", "home")}`,
    "",
    `Base URL: ${SITE_URL}/`,
    "",
    `- Alamat: ${BUSINESS.streetAddress}`,
    `- Jam buka: ${BUSINESS.openingHours.id.replaceAll(" | ", " ").replaceAll("\n", "; ")}`,
    `- WhatsApp: ${BUSINESS.serviceAdmins.map(([, label]) => label).join(", ")}`,
    `- Email: ${BUSINESS.email}`,
    `- Instagram: https://www.instagram.com/${BUSINESS.instagram}/`,
    `- Google Maps: ${BUSINESS.mapsUrl}`,
    "",
    "### Pertanyaan umum",
    "",
    ...FAQ.home.id.items.map(([question, answer]) => `- ${question} ${answer}`),
    "",
    "## Unit usaha",
    "",
    ...UNITS.id.map(([anchor, name, about]) => `- [${name}](${absoluteUrl(ROUTES.id[2])}#${anchor}): ${about}`),
    "",
    "## Halaman",
    "",
    ...pageList("id"),
    "",
    "## English pages",
    "",
    ...pageList("en"),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
