import type { SiteLanguage } from "./languages";

/** English text to its translation. Keys are the English texts themselves, with single spaces. */
export type Dictionary = Record<string, string>;

const LETTER = /\p{L}/u;
/** "3.4x", "$12.5K" and "18%" are numbers, not words. */
const ONLY_NUMBERS = /^[^\p{L}]*(\d[xkKM]?[^\p{L}]*)+$/u;
/** "M1 1h3.5v12H1z" draws an SVG shape. */
const DRAWING = /^[Mm][-\d\s.,]+[aAcChHlLmMqQsStTvVzZ][-\d\s.,aAcChHlLmMqQsStTvVzZ]*$/;
const NUMBER = /\d+(?:[.,]\d+)*/g;

export const keyOf = (text: string) => text.replace(/\s+/g, " ").trim();
export const hasWords = (text: string) => LETTER.test(text) && !ONLY_NUMBERS.test(text) && !DRAWING.test(text);

/** "Billed $891 yearly" becomes "Billed ${0} yearly", so one translation serves every amount. */
export function maskNumbers(text: string): { key: string; numbers: string[] } {
  const numbers: string[] = [];
  return { key: text.replace(NUMBER, (n) => `{${numbers.push(n) - 1}}`), numbers };
}

/** English writes 1,240.5; Spanish, Portuguese and German write 1.240,5; French writes 1 240,5. */
export function localNumbers(text: string, { code }: SiteLanguage): string {
  if (code === "en") return text;
  const thousands = code === "fr" ? "\u202f" : ".";
  return text.replace(NUMBER, (n) => {
    if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(n)) {
      const [whole = "", decimals] = n.split(".");
      return whole.replace(/,/g, thousands) + (decimals ? `,${decimals}` : "");
    }
    return /^\d+\.\d+$/.test(n) ? n.replace(".", ",") : n;
  });
}

/** The translation with the spaces the English text had around it, or undefined when there is none. */
export function findText(text: string, dictionary: Dictionary, language: SiteLanguage): string | undefined {
  const key = keyOf(text);
  let found = dictionary[key];
  if (found === undefined) {
    const { key: masked, numbers } = maskNumbers(key);
    if (numbers.length) found = dictionary[masked]?.replace(/\{(\d+)\}/g, (_, i) => localNumbers(numbers[Number(i)] ?? "", language));
  }
  if (found === undefined) return undefined;
  const before = /^\s*/.exec(text)?.[0] ?? "";
  const after = /\s*$/.exec(text)?.[0] ?? "";
  return before + found + after;
}
