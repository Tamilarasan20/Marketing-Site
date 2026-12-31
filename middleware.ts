import { next, rewrite, waitUntil } from '@vercel/functions';

// Vercel Routing Middleware: reports AI / search / link-preview bot hits to Minilytics
// (crawlers don't run the JS tracker). The visitor's response is never delayed:
// the report is sent in the background with waitUntil, and failures are ignored.
// Needs MINILYTICS_API_KEY (Minilytics → Settings & install → Bot analytics) in the Vercel env.

const MINILYTICS_HOST = 'https://minilytics.loraloop.workers.dev';

// Likely bots only, so human visitors cost no extra request. Minilytics classifies
// the user agent and ignores ones it doesn't know.
const CRAWLER =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|perplexity|-User\b|-ai\b|GoogleOther|Google-Extended|GoogleAgent|Gemini|NotebookLM|ExternalFetcher|ExternalAgent|cohere/i;

/** Addresses that prerender.mjs also writes as <address>.md. */
const HAS_MARKDOWN = /^\/((blog|compare)\/[a-z][\w-]+|integrations(\/[a-z]+)?|(for|ai)-[a-z-]+|lora|solution|about|tools|pricing|enterprise|market-intelligence|bring-your-own-ai|new-year|free-meta-ads-audit)$/;

export default function middleware(request: Request) {
  const ua = request.headers.get('user-agent') ?? '';
  const key = process.env.MINILYTICS_API_KEY;
  const url = new URL(request.url);
  if (key && CRAWLER.test(ua)) {
    const report = (path: string, body: object) =>
      fetch(`${MINILYTICS_HOST}${path}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }).catch(() => {});
    // Two separate stores: /bots feeds Bot analytics, /crawlers keeps the AI crawlers history going.
    waitUntil(
      Promise.all([
        // Bot analytics stores no query string, so don't send one. Over 1024 chars of user agent is refused.
        report('/api/v1/bots', { url: url.origin + url.pathname, user_agent: ua.slice(0, 1024) }),
        report('/api/v1/crawlers', { ua, path: url.pathname + url.search }),
      ]),
    );
  }
  // Pages and articles also exist as plain Markdown (prerender.mjs), at the same address with .md. AI apps that ask for
  // Markdown get it straight away. The copy itself stays out of search results, so it can't replace the page.
  if (/^\/(?!skills\.md$).+\.md$/.test(url.pathname)) return next({ headers: { 'X-Robots-Tag': 'noindex' } });
  if (HAS_MARKDOWN.test(url.pathname) && request.headers.get('accept')?.includes('text/markdown')) {
    return rewrite(new URL(`${url.pathname}.md`, url), { headers: { Vary: 'Accept' } });
  }
  return next();
}

export const config = {
  // Pages plus robots.txt / sitemap.xml / llms.txt; skip built assets, scripts, styles, images, video and fonts.
  matcher: ['/((?!assets/|.*\\.(?:js|css|map|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|mp4|webm)$).*)'],
};
