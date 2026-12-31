import { BOTS, check, parseRobots } from './robots';

/** Checks one page for the things AI answers need. Runs on the server in api/aeo-check.ts and uses no AI. */

export type Status = 'good' | 'improve' | 'fix';
export interface AeoCheck { id: string; label: string; status: Status; detail: string; fix?: string }
export interface AeoReport {
  url: string;
  score: number;
  checks: AeoCheck[];
  bots: { name: string; does: string; allowed: boolean; reason: string }[];
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/g, (_, e: string) => ENTITIES[e] ?? "'");
const tidy = (s: string) => decode(s).replace(/\s+/g, ' ').trim();

const attr = (tag: string, name: string) => {
  const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i').exec(tag.slice(0, 5000));
  return m ? decode(m[1] ?? m[2] ?? m[3] ?? '').trim() : '';
};

/** Where a tag ends. A > inside a quoted value does not count. */
function tagEnd(html: string, from: number): number {
  let quote = '';
  let before = '';
  for (let i = from; i < html.length; i++) {
    const ch = html[i];
    if (quote) { if (ch === quote) quote = ''; }
    else if (ch === '>') return i;
    else if ((ch === '"' || ch === "'") && before === '=') quote = ch;
    if (ch.trim()) before = ch;
  }
  return html.length;
}

/** Tags whose contents are not text on the page. */
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'textarea', 'title', 'iframe']);

/** Reads the HTML once from start to end, so a very large or broken page cannot make it slow. */
export function readPage(html: string) {
  const page = { title: '', metas: [] as string[], headings: [] as { level: number; text: string }[], jsonLd: [] as string[], hasTime: false, text: '' };
  const text: string[] = [];
  let heading: { level: number; text: string } | undefined;
  const say = (s: string) => { text.push(s); if (heading) heading.text += s; };

  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) { say(html.slice(i)); break; }
    say(html.slice(i, lt));
    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      i = end === -1 ? html.length : end + 3;
      continue;
    }
    if (!/[a-z/!?]/i.test(html[lt + 1] ?? '')) { say('<'); i = lt + 1; continue; }

    const gt = tagEnd(html, lt + 1);
    const tag = html.slice(lt, gt);
    const name = /^<\/?([a-z][a-z0-9-]*)/i.exec(tag.slice(0, 40))?.[1].toLowerCase() ?? '';
    const closing = tag[1] === '/';
    i = gt + 1;

    if (!closing && SKIP.has(name) && !tag.endsWith('/')) {
      const close = new RegExp(`</${name}`, 'gi');
      close.lastIndex = i;
      const end = close.exec(html)?.index ?? html.length;
      if (name === 'title' && !page.title) page.title = tidy(html.slice(i, end));
      if (name === 'script' && /ld\+json/i.test(attr(tag, 'type'))) page.jsonLd.push(html.slice(i, end));
      i = end;
      continue;
    }
    if (name === 'meta') page.metas.push(tag);
    if (name === 'time') page.hasTime = true;
    if (/^h[1-6]$/.test(name)) {
      if (heading) page.headings.push({ ...heading, text: tidy(heading.text) });
      heading = closing ? undefined : { level: Number(name[1]), text: '' };
    }
    say(' ');
  }
  page.text = tidy(text.join(''));
  return page;
}

/** Languages such as Japanese have no spaces, so about two characters count as a word. */
const countWords = (s: string) => {
  const cjk = s.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g)?.length ?? 0;
  return s.replace(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length + Math.round(cjk / 2);
};

function readJsonLd(blocks: string[]) {
  const types = new Set<string>();
  let broken = 0;
  let author = false;
  let date = false;
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!node || typeof node !== 'object') return;
    const o = node as Record<string, unknown>;
    for (const t of [o['@type']].flat()) if (typeof t === 'string') types.add(t.slice(0, 60));
    if (o.author) author = true;
    if (o.datePublished || o.dateModified) date = true;
    Object.values(o).forEach(walk);
  };
  for (const block of blocks) {
    try { walk(JSON.parse(block)); } catch { broken++; }
  }
  return { types: [...types], broken, author, date };
}

const QUESTION = /\?\s*$|^(how|what|why|when|where|who|which|can|does|do|is|are|should)\s/i;

export interface PageInput {
  url: string;
  html: string;
  /** The X-Robots-Tag header, if any. */
  header: string;
  /** Text of robots.txt, '' when the site has none, or null when it could not be read. */
  robots: string | null;
}

export function checkPage({ url, html, header, robots }: PageInput): AeoReport {
  const page = readPage(html);
  const { pathname, search } = new URL(url);
  const rules = parseRobots(robots ?? '');
  const bots = BOTS.filter((b) => b.use === 'answers').map((b) => ({ name: b.name, does: b.does, ...check(rules, b, pathname + search) }));
  const blocked = bots.filter((b) => !b.allowed);

  const meta = (...names: string[]) => page.metas.filter((m) => names.includes((attr(m, 'name') || attr(m, 'property')).toLowerCase())).map((m) => attr(m, 'content'));
  // A header can speak to one named bot only, such as "otherbot: noindex". That one does not count here.
  const general = /^(?!googlebot|bingbot|max-|unavailable)[\w-]+\s*:/i.test(header.trim()) ? '' : header;
  const orders = [...meta('robots', 'googlebot', 'bingbot'), general].join(',').toLowerCase();
  const hidden = /\b(noindex|none)\b/.test(orders);
  const noQuote = /\bnosnippet\b|max-snippet\s*:\s*0\b/.test(orders);

  const words = countWords(page.text);
  const description = meta('description')[0] ?? '';
  const h1 = page.headings.filter((h) => h.level === 1 && h.text);
  const sections = page.headings.filter((h) => (h.level === 2 || h.level === 3) && h.text);
  const questions = sections.filter((h) => QUESTION.test(h.text));
  const data = readJsonLd(page.jsonLd);
  const author = data.author || meta('author').some(Boolean);
  const date = data.date || page.hasTime || meta('article:published_time', 'article:modified_time').some(Boolean);

  const checks: AeoCheck[] = [];
  let score = 0;
  const add = (points: number, share: number, c: Omit<AeoCheck, 'status'>) => {
    score += points * share;
    // "Fix" is kept for the checks that weigh the most.
    checks.push({ ...c, status: share >= 1 ? 'good' : share === 0 && points >= 8 ? 'fix' : 'improve', fix: share >= 1 ? undefined : c.fix });
  };

  if (robots === null) {
    add(25, 0.5, { id: 'bots', label: 'AI bots can visit', detail: 'We could not read this site’s robots.txt file.', fix: 'Open /robots.txt on your site and make sure it loads. If it returns an error, some bots stay away.' });
  } else {
    add(25, (bots.length - blocked.length) / bots.length, {
      id: 'bots', label: 'AI bots can visit',
      detail: blocked.length ? `Blocked by robots.txt: ${blocked.map((b) => b.name).join(', ')}.` : 'Your robots.txt lets the main search and AI answer bots read this page.',
      fix: 'Remove the lines that block these bots from your robots.txt file.',
    });
  }
  add(15, hidden || noQuote ? 0 : 1, {
    id: 'index', label: 'The page may be shown and quoted',
    detail: hidden ? 'The page tells search engines not to list it (noindex).' : noQuote ? 'The page tells search engines not to quote it (nosnippet).' : 'Nothing on the page tells search engines to hide it.',
    fix: `Remove ${hidden ? 'noindex' : 'nosnippet'} from the robots tag or header if you want this page to appear in answers.`,
  });
  add(20, words >= 150 ? 1 : words >= 50 ? 0.5 : 0, {
    id: 'text', label: 'The text loads without JavaScript',
    detail: `We found ${words.toLocaleString('en-US')} words in the page before any JavaScript runs.`,
    fix: 'Many AI bots do not run JavaScript. Send the main text in the HTML, and aim for at least 150 words.',
  });
  add(8, ((page.title ? 1 : 0) + (description ? 1 : 0)) / 2, {
    id: 'title', label: 'Title and description',
    detail: page.title && description ? 'Both are there.' : !page.title && !description ? 'Both are missing.' : page.title ? 'The description is missing.' : 'The title is missing.',
    fix: 'Say in plain words what the page is about. Aim for up to 60 characters in the title and 155 in the description.',
  });
  add(5, h1.length === 1 ? 1 : h1.length ? 0.5 : 0, {
    id: 'h1', label: 'One main heading',
    detail: h1.length === 1 ? 'The page has one H1 heading.' : h1.length ? `The page has ${h1.length} H1 headings.` : 'The page has no H1 heading.',
    fix: 'Use one H1 that names the topic of the page.',
  });
  add(12, data.types.length ? (data.broken ? 0.5 : 1) : 0, {
    id: 'schema', label: 'Structured data',
    detail: `${data.types.length ? `Found: ${data.types.slice(0, 6).join(', ')}${data.types.length > 6 ? ' and more' : ''}.` : 'We found no working schema markup.'}${data.broken ? ` ${data.broken} block${data.broken > 1 ? 's have' : ' has'} an error and cannot be read.` : ''}`,
    fix: 'Add schema markup that says what the page is, such as a product, an article or a list of questions.',
  });
  add(5, sections.length >= 2 ? 1 : sections.length ? 0.5 : 0, {
    id: 'sections', label: 'Clear sections',
    detail: `The page has ${sections.length} section heading${sections.length === 1 ? '' : 's'}.`,
    fix: 'Split the page with H2 headings, so each part answers one thing.',
  });
  add(5, questions.length || data.types.includes('FAQPage') ? 1 : 0, {
    id: 'questions', label: 'Answers real questions',
    detail: questions.length ? `${questions.length} heading${questions.length === 1 ? ' is' : 's are'} written as a question.` : data.types.includes('FAQPage') ? 'The page has a list of questions and answers.' : 'No heading is written as a question.',
    fix: 'Use questions your buyers ask as headings, and answer each one in the first sentence below it.',
  });
  add(5, ((author ? 1 : 0) + (date ? 1 : 0)) / 2, {
    id: 'source', label: 'Author and date',
    detail: author && date ? 'The page names an author and a date.' : author ? 'We found an author but no date.' : date ? 'We found a date but no author.' : 'We found no author or date.',
    fix: 'For articles and guides, show who wrote the page and when it was updated. Shop and home pages can skip this.',
  });

  // A page that bots cannot open, list or read cannot score well, however tidy it is.
  if (hidden || noQuote || words < 50 || blocked.length === bots.length) score = Math.min(score, 40);
  return { url, score: Math.round(score), checks, bots };
}
