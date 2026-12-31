// Reads one public page and its robots.txt for the AEO checker (/tools/aeo-checker), then returns the findings.
// No AI, no keys and nothing stored. The page's own text is never returned, so this cannot be used as a proxy.

import { checkPage } from '../src/lib/aeo';

export const config = { runtime: 'edge' };

const AGENT = 'Mozilla/5.0 (compatible; LoraloopAEOChecker/1.0; +https://loraloop.com/tools/aeo-checker)';
const MAX_PAGE = 2_000_000;
const MAX_ROBOTS = 500_000;
const MAX_HOPS = 5;
const TIMEOUT = 12_000;

// Slows down one visitor who sends many checks. Each server copy counts for itself, so this is a brake, not a wall.
const PER_MINUTE = 12;
const recent = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.set(ip, [...times, now]);
  return times.length >= PER_MINUTE;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

/** A problem to show to the visitor. */
class Problem extends Error {}

/** Only normal public websites: no IP addresses, private names, logins or odd ports. */
export function publicUrl(input: string, base?: string): URL {
  let url: URL;
  try {
    url = new URL(base || /^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : `https://${input}`, base);
  } catch {
    throw new Problem('That link does not look right. Try yoursite.com/page.');
  }
  const host = url.hostname.replace(/\.$/, '').toLowerCase();
  const ok = /^https?:$/.test(url.protocol) && !url.port && !url.username && !url.password
    && host.includes('.') && /[a-z]/.test(host.split('.').pop() ?? '') && !host.startsWith('[')
    && !/\.(local|localhost|internal|intranet|lan|corp|home|test|invalid|example|onion|arpa)$/.test(host);
  if (!ok) throw new Problem('We can only check public websites, such as yoursite.com/page.');
  url.hash = '';
  return url;
}

/** Follows redirects by hand, so every stop is checked too. */
async function open(start: URL, signal: AbortSignal, accept: string): Promise<{ res: Response; url: URL }> {
  let url = start;
  for (let hop = 0; hop <= MAX_HOPS; hop++) {
    const res = await fetch(url, { redirect: 'manual', signal, headers: { 'User-Agent': AGENT, Accept: accept, 'Accept-Language': 'en,*;q=0.5' } });
    const next = res.status >= 300 && res.status < 400 && res.headers.get('location');
    if (!next) return { res, url };
    await res.body?.cancel();
    url = publicUrl(next, url.href);
  }
  throw new Problem('That link redirects too many times.');
}

async function readText(res: Response, max: number): Promise<string> {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (size < max) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  await reader.cancel().catch(() => {});
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) { bytes.set(c, at); at += c.length; }
  const charset = /charset=["']?([\w-]+)/i.exec(res.headers.get('content-type') ?? '')?.[1] ?? 'utf-8';
  try { return new TextDecoder(charset).decode(bytes); } catch { return new TextDecoder().decode(bytes); }
}

/** '' when the site has no robots.txt, null when it could not be read. */
async function readRobots(page: URL, signal: AbortSignal): Promise<string | null> {
  try {
    const { res } = await open(new URL('/robots.txt', page), signal, 'text/plain,*/*;q=0.5');
    if (res.ok) return await readText(res, MAX_ROBOTS);
    await res.body?.cancel();
    return res.status >= 400 && res.status < 500 && res.status !== 429 ? '' : null;
  } catch {
    return null;
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  // Browsers say where a request comes from. Other sites may not use this.
  const from = req.headers.get('sec-fetch-site');
  if (from && from !== 'same-origin') return json({ error: 'Not allowed' }, 403);
  if (tooMany(req.headers.get('x-real-ip') ?? 'unknown')) return json({ error: 'That was a lot of checks. Please wait a minute and try again.' }, 429);

  let input = '';
  try {
    const body = (await req.json()) as { url?: unknown };
    if (typeof body?.url === 'string') input = body.url.trim();
  } catch { /* answered below */ }
  if (!input || input.length > 2000) return json({ error: 'Add the website link you want to check.' }, 400);

  try {
    const signal = AbortSignal.timeout(TIMEOUT);
    const { res, url } = await open(publicUrl(input), signal, 'text/html,application/xhtml+xml');
    if (!res.ok) {
      await res.body?.cancel();
      const blocked = [401, 403, 429, 503].includes(res.status);
      throw new Problem(blocked
        ? `The site turned our checker away (error ${res.status}). AI bots may be turned away too, so ask whoever runs the site to check its bot protection.`
        : `The page answered with error ${res.status}. Check the link and try again.`);
    }
    if (!/html/i.test(res.headers.get('content-type') ?? 'text/html')) {
      await res.body?.cancel();
      throw new Problem('That link is a file, not a web page. Try a normal page.');
    }
    const [html, robots] = await Promise.all([readText(res, MAX_PAGE), readRobots(url, signal)]);
    return json(checkPage({ url: url.href, html, header: res.headers.get('x-robots-tag') ?? '', robots }));
  } catch (err) {
    if (err instanceof Problem) return json({ error: err.message }, 422);
    const slow = err instanceof Error && /Timeout|Abort/.test(err.name);
    return json({ error: slow ? 'The site took too long to answer. Please try again.' : 'We could not open that page. Check the link and try again.' }, 422);
  }
}
