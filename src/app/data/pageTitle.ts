const BRAND = ' | Loraloop';

/** Google shows about 60 characters of a title, so a long one goes without the brand name. */
export const pageTitle = (title: string): string => (title.length + BRAND.length > 60 ? title : title + BRAND);

/** Google shows about 160 characters of a description: end at a sentence when one fits, else at a word. */
export function metaDescription(text: string): string {
  if (text.length <= 160) return text;
  const sentence = /^.{80,159}[.!?](?=\s)/s.exec(text);
  return sentence ? sentence[0] : `${text.slice(0, 158).replace(/[\s,;:]+\S*$/, '')}…`;
}
