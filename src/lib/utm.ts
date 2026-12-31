/** Builds campaign links for the UTM link builder. */

export interface Utm { source: string; medium: string; campaign: string; term: string; content: string }

/** Lower case and dashes, so one campaign never shows up as three. Ad platform fill-ins such as {{ad.name}} stay as they are. */
export const cleanTag = (value: string) => (value.includes('{') ? value.trim() : value.trim().toLowerCase().replace(/\s+/g, '-'));

const encode = (value: string) => encodeURIComponent(value).replace(/%7B/g, '{').replace(/%7D/g, '}');

export function buildUtm(address: string, utm: Utm, clean: boolean): { link?: string; problem?: string } {
  const value = address.trim();
  if (!value) return { problem: 'Add your website link.' };
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return { problem: 'That link does not look right. Try yoursite.com/page.' };
  }
  if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.')) return { problem: 'That link does not look right. Try yoursite.com/page.' };

  const missing = (['source', 'medium', 'campaign'] as const).filter((k) => !utm[k].trim());
  if (missing.length) return { problem: `Add the ${missing.join(', ')}.` };

  const tags = (Object.keys(utm) as (keyof Utm)[])
    .filter((k) => utm[k].trim())
    .map((k) => `utm_${k}=${encode(clean ? cleanTag(utm[k]) : utm[k].trim())}`);
  // Keep what the address already has, except old values of the tags set here.
  const kept = url.search.slice(1).split('&').filter((p) => p && !tags.some((t) => t.split('=')[0] === p.split('=')[0]));
  return { link: `${url.origin}${url.pathname}?${[...kept, ...tags].join('&')}${url.hash}` };
}
