import { LANGS } from "@/lib/site";

/**
 * Decides whether a visitor should be moved to their saved language.
 * Called once on every full page load, by components/SiteEffects.js.
 *
 * @param {object} input
 * @param {string} input.currentLang      language of the page being opened
 * @param {string|null} input.savedLang   last language stored in this browser (null on first visit)
 * @param {boolean} input.alreadyRedirected  true if we already redirected during this tab session
 * @returns {boolean} true = go to the same page in savedLang
 */
export function shouldRedirectToSavedLanguage({ currentLang, savedLang, alreadyRedirected }) {
  // At most once per tab session, so a visitor is never bounced back and forth.
  if (alreadyRedirected) return false;
  // Ignore a first visit (null) and any unexpected value left in storage.
  if (!LANGS.includes(savedLang)) return false;
  return savedLang !== currentLang;
}
