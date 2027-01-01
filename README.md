# CV. Karya Putra Ragil

Bilingual (ID/EN) company profile built with Next.js (App Router) and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Where to edit

| What | File |
|---|---|
| Menu, footer and call-to-action text | `lib/site.js` |
| Street address, opening hours, Google Maps link (empty = hidden) | `lib/business.js` |
| Form endpoint and destination email (empty endpoint = simulated, nothing stored) | `lib/form.js` |
| FAQ (visible text and structured data) | `lib/faq.js` |
| Business structured data | `lib/schema.js` |
| Production domain (canonical URLs, sitemap) | `lib/seo.js` |
| Summary for AI assistants, built from the data above | `app/llms.txt/route.js` |
| Page content | `app/(id)/` and `app/(en)/` |
| Visual style | `app/modern.css` (loaded after `app/theme.css`) |

## Environment variables

| Name | Purpose |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | Optional. Google Search Console HTML-tag verification code. |
