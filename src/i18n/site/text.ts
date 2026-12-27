import { findText, hasWords, keyOf, localNumbers, type Dictionary } from "./dictionary";
import { ENGLISH, languageOf } from "./languages";

/**
 * The language of the open page. The address decides it (/de/pricing is German), and the page's HTML
 * brings the texts in `__SITE_TEXT__` before the app starts (see prerender.mjs).
 */
const scope = globalThis as {
  location?: Location;
  __SITE_TEXT__?: Dictionary;
  /** Set by scripts/translate-site.mjs to list every text a page shows. */
  __SITE_COLLECT__?: (text: string, count: number) => void;
};

export const language = scope.location ? languageOf(scope.location.pathname) : ENGLISH;
export const dictionary = scope.__SITE_TEXT__;
export const collect = scope.__SITE_COLLECT__;
export const active = language !== ENGLISH || !!collect;

/** A text in the page's language, or the English text while it has no translation. */
export function translate(text: string): string {
  if (!active) return text;
  if (!hasWords(text)) return dictionary ? localNumbers(text, language) : text;
  collect?.(keyOf(text), 1);
  return (dictionary && findText(text, dictionary, language)) ?? text;
}
