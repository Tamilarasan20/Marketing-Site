import geminiLogo from '../assets/platform-gemini.svg';
import grokLogo from '../assets/platform-grok.svg';
import '../styles/ai-pill.css';

/**
 * The floating pill at the bottom of the page: "Read it in" on a blog article, "Use Loraloop in" on the other
 * pages. One click opens the AI app with the question in it. Plain DOM, because the homepage
 * (home-2/index.html) has no React.
 */

interface App {
  logo: string;
  url: (question: string) => string;
  /** Opens on a login page that may drop the question, so the question is copied as well. */
  copy?: true;
}

// Checked in December 2026: ChatGPT starts by itself. Grok and Kimi show the question and wait for one press.
const APPS = {
  ChatGPT: { logo: '/home-2/logos/chatgpt.webp', url: (q) => `https://chatgpt.com/?q=${q}` },
  Claude: { logo: '/home-2/logos/claude.svg', url: (q) => `https://claude.ai/new?q=${q}` },
  // Gemini has no link that fills in the question.
  Gemini: { logo: geminiLogo, url: () => 'https://gemini.google.com/app', copy: true },
  Perplexity: { logo: '/home-2/logos/perplexity.svg', url: (q) => `https://www.perplexity.ai/search?q=${q}` },
  Grok: { logo: grokLogo, url: (q) => `https://grok.com/?q=${q}` },
  Muse: { logo: '/home-2/logos/muse.webp', url: (q) => `https://muse.ai/?q=${q}`, copy: true },
  Manus: { logo: '/home-2/logos/manus.svg', url: (q) => `https://manus.im/app?q=${q}`, copy: true },
  Kimi: { logo: '/home-2/logos/kimi.svg', url: (q) => `https://www.kimi.com/_prefill_chat?prefill_prompt=${q}&send_immediately=true` },
} satisfies Record<string, App>;

/** The apps of the "Use Loraloop in" pill. The first two always show. */
export const USE_APPS: (keyof typeof APPS)[] = ['Claude', 'ChatGPT', 'Gemini', 'Perplexity', 'Grok', 'Muse', 'Manus', 'Kimi'];

interface Article { markdownUrl: string; link: string; setup: string }

interface Options {
  /** For tracking, and for remembering that this pill was closed. */
  place: 'home' | 'site' | 'blog';
  label: string;
  close: string;
  question: string;
  /** Phones show the first two and keep the rest behind a button. With `copy` or `article`, every screen does. */
  apps: (keyof typeof APPS)[];
  /** Adds the question and a button that copies it to the opened pill. */
  copy?: { label: string; done: string };
  /** Turns the opened pill into a list, with ways to take the article along. */
  article?: Article;
  /** Says when something else on the page needs the space. */
  hidden?: () => boolean;
}

/** Phones and tablets have room for one bar: the pill first, then the blog's sign-up bar for the rest of the page. */
export const isLateInArticle = () => window.scrollY > (document.documentElement.scrollHeight - window.innerHeight) * 0.4;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attributes: Record<string, string>, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

/** An icon drawn in the text colour. */
function icon(path: string): Node {
  const holder = document.createElement('div');
  holder.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  return holder.firstElementChild!;
}

/** A button that copies a text and says so for two seconds. */
function copyButton(path: string, label: string, done: string, location: string, what: string, read: () => string | Promise<string>, hint?: HTMLElement): HTMLButtonElement {
  const said = el('span', { 'aria-live': 'polite' }, label);
  const button = el('button', {
    type: 'button',
    class: 'ai-pill-app ai-pill-extra ai-pill-copy',
    'data-ml-goal': 'pill_copy',
    'data-ml-goal-location': location,
    'data-ml-goal-what': what,
  }, icon(path), hint ? el('span', {}, said, hint) : said);
  let timer = 0;
  const say = (words: string) => {
    said.textContent = words;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { said.textContent = label; }, 2000);
  };
  button.addEventListener('click', async () => {
    try {
      // Safari only allows a copy straight after the click, so a text that is ready is not awaited.
      const text = read();
      await navigator.clipboard.writeText(typeof text === 'string' ? text : await text);
      say(done);
    } catch {
      say('Could not copy. Try again.');
    }
  });
  return button;
}

/** The article without Markdown signs. Table cells are split by tabs, so they paste into a sheet. */
function plainText(markdown: string): string {
  return markdown
    .split('\n')
    .filter((line) => !/^\|[\s:|-]+\|$/.test(line) && !line.startsWith('```'))
    .map((line) => (/^\|.*\|$/.test(line) ? line.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim()).join('\t') : line.replace(/^(#{1,6}|>)\s+/, '')))
    .join('\n')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\\([|*_])/g, '$1')
    .replace(/\n{3,}/g, '\n\n');
}

/** The rows under the AI apps: ways to take the article along, and the setup prompt. */
function articleRows(article: Article, location: string) {
  // Loaded when the menu opens, so it is ready for the copy buttons.
  let markdown = '';
  let loading: Promise<string> | undefined;
  const load = () => (loading ??= fetch(article.markdownUrl).then(async (answer) => {
    const body = await answer.text();
    if (!answer.ok || !body.startsWith('# ')) throw new Error('No Markdown version');
    return (markdown = body);
  }).catch((error) => { loading = undefined; throw error; }));
  const read = () => markdown || load();
  const rule = () => el('hr', { class: 'ai-pill-rule' });
  const setup = copyButton('M6 6h7.5v7.5H6zM3.5 10h-1V2.5H10v1', 'Set up Loraloop in your AI', 'Copied. Paste it in your AI.', location, 'setup', () => article.setup,
    el('small', {}, 'Copies a setup prompt to paste into it'));
  setup.querySelector('svg')!.replaceWith(logos(['ChatGPT', 'Claude', 'Gemini']));
  const rows = [
    rule(),
    copyButton('M9 1.8H4.2v12.4h7.6V4.6zM9 1.8v2.8h2.8M7 7.8L5.8 9.2 7 10.6M9 7.8l1.2 1.4L9 10.6', 'Copy as Markdown', 'Copied', location, 'markdown', read),
    copyButton('M9 1.8H4.2v12.4h7.6V4.6zM9 1.8v2.8h2.8M6.2 7.8h3.6M6.2 10.6h3.6', 'Copy as plain text', 'Copied', location, 'text', () => (markdown ? plainText(markdown) : load().then(plainText))),
    el('a', { class: 'ai-pill-app ai-pill-extra', href: article.markdownUrl, target: '_blank', rel: 'noopener' }, icon('M9.5 2.5h4v4M13.5 2.5L7.5 8.5M11.5 9.5v4h-9v-9h4'), 'View as Markdown'),
    rule(),
    copyButton('M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.2-2.2a2.6 2.6 0 0 0-3.7-3.7l-.9.9M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.5 8.8a2.6 2.6 0 0 0 3.7 3.7l.9-.9', 'Copy link', 'Copied', location, 'link', () => article.link),
    rule(),
    setup,
  ];
  return { rows, read, load: () => { load().catch(() => {}); } };
}

/** Logos that overlap a little. */
const logos = (names: (keyof typeof APPS)[]) => el('span', { class: 'ai-pill-logos' }, ...names.map((name) => el('img', { src: APPS[name].logo, alt: '', width: '18', height: '18' })));

const closedKey = (pill: 'read' | 'use') => `loraloop_pill_${pill}_closed`;

// A closed pill stays closed from page to page. A refresh brings it back. Runs once per page load.
try {
  const [load] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  if (load?.type === 'reload') {
    sessionStorage.removeItem(closedKey('read'));
    sessionStorage.removeItem(closedKey('use'));
  }
} catch { /* storage blocked: nothing was saved */ }

/** Adds the pill to the page and returns a function that removes it. */
export function mountAiPill({ place, label, close, question, apps, copy, article, hidden }: Options): () => void {
  const key = closedKey(place === 'blog' ? 'read' : 'use');
  try { if (sessionStorage.getItem(key)) return () => {}; } catch { /* storage blocked: the pill shows again on the next page */ }

  const text = el('span', { class: 'ai-pill-label', 'aria-live': 'polite' }, label);
  const links = apps.map((name, i) => {
    const app: App = APPS[name];
    const link = el('a', {
      class: i > 1 ? 'ai-pill-app ai-pill-extra' : 'ai-pill-app',
      href: app.url(encodeURIComponent(question)),
      target: '_blank',
      rel: 'noopener noreferrer',
      'data-ml-goal': 'ask_ai',
      'data-ml-goal-location': `${place}_pill`,
      'data-ml-goal-app': name,
    }, el('img', { src: app.logo, alt: '', width: '18', height: '18' }), article ? el('span', {}, el('span', { class: 'ai-pill-verb' }, 'Open in '), name) : name);
    if (app.copy) {
      link.addEventListener('click', () => {
        navigator.clipboard?.writeText(question).then(() => { text.textContent = `Question copied. Paste it in ${name}.`; }, () => {});
      });
    }
    return link;
  });

  const pill = el('aside', { class: `ai-pill ai-pill-off${copy || article ? ' ai-pill-menu' : ''}${article ? ' ai-pill-list' : ''}`, 'aria-label': label }, text, ...links);
  if (copy) {
    text.after(el('p', { class: 'ai-pill-prompt' }, question));
    pill.append(copyButton('M6 6h7.5v7.5H6zM3.5 10h-1V2.5H10v1', copy.label, copy.done, `${place}_pill`, 'prompt', () => question));
  }
  let onOpen = () => {};
  if (article) {
    const { rows, load } = articleRows(article, `${place}_pill`);
    onOpen = load;
    pill.append(...rows);
  }
  if (apps.length > 2) {
    const more = el('button', { type: 'button', class: 'ai-pill-more', 'aria-label': article ? 'More options' : 'More AI apps', 'aria-expanded': 'false' }, icon('M4 10l4-4 4 4'));
    more.addEventListener('click', () => {
      const open = pill.classList.toggle('ai-pill-open');
      more.setAttribute('aria-expanded', String(open));
      if (open) onOpen();
    });
    pill.append(more);
  }
  const shut = el('button', { type: 'button', class: 'ai-pill-close', 'aria-label': close }, icon('M4 4l8 8M12 4l-8 8'));
  pill.append(shut);

  // Out of the way of the footer, which has the language links and the light and dark switch.
  const update = () => {
    const footer = document.querySelector('.site-foot');
    pill.classList.toggle('ai-pill-off', (!!footer && footer.getBoundingClientRect().top < window.innerHeight) || !!hidden?.());
  };
  // Runs once at the start, and again when the page's content arrives and moves the footer.
  const grown = new ResizeObserver(update);
  const remove = () => {
    grown.disconnect();
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    pill.remove();
  };
  shut.addEventListener('click', () => {
    try { sessionStorage.setItem(key, '1'); } catch { /* see above */ }
    remove();
  });

  document.body.append(pill);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  grown.observe(document.body);
  return remove;
}

/** The "Copy for AI" button beside a blog article: it copies the article, and its arrow opens the same list as the pill. */
export function mountCopyMenu(holder: HTMLElement, { question, apps, article }: { question: string; apps: (keyof typeof APPS)[]; article: Article }): () => void {
  const location = 'blog_sidebar';
  const { rows, read, load } = articleRows(article, location);
  const links = apps.map((name) => {
    const app: App = APPS[name];
    const said = el('span', { 'aria-live': 'polite' }, `Open in ${name}`);
    const link = el('a', {
      class: 'ai-pill-app',
      href: app.url(encodeURIComponent(question)),
      target: '_blank',
      rel: 'noopener noreferrer',
      'data-ml-goal': 'ask_ai',
      'data-ml-goal-location': location,
      'data-ml-goal-app': name,
    }, el('img', { src: app.logo, alt: '', width: '18', height: '18' }), said);
    if (app.copy) link.addEventListener('click', () => { navigator.clipboard?.writeText(question).then(() => { said.textContent = `Question copied. Paste it in ${name}.`; }, () => {}); });
    return link;
  });

  const main = copyButton('', 'Copy for AI', 'Copied', location, 'markdown', read);
  main.className = 'ai-copy-main';
  main.querySelector('svg')!.replaceWith(logos(['Claude', 'ChatGPT', 'Gemini']));
  // Loaded before the click, because Safari only allows a copy straight after it.
  main.addEventListener('pointerenter', load);
  main.addEventListener('focus', load);

  const list = el('div', { class: 'ai-copy-list ai-pill-list ai-pill-open' }, ...links, ...rows);
  list.hidden = true;
  const more = el('button', { type: 'button', class: 'ai-copy-more', 'aria-label': 'More options', 'aria-expanded': 'false' }, icon('M4 6l4 4 4-4'));
  const show = (open: boolean) => {
    list.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
    if (!open) return;
    load();
    list.style.maxHeight = `${Math.max(200, window.innerHeight - list.getBoundingClientRect().top - 12)}px`;
  };
  more.addEventListener('click', () => show(!!list.hidden));

  const box = el('div', { class: 'ai-copy' }, main, more, list);
  const outside = (event: Event) => { if (!list.hidden && !box.contains(event.target as Node)) show(false); };
  const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && !list.hidden) { show(false); more.focus(); } };
  holder.append(box);
  document.addEventListener('pointerdown', outside);
  document.addEventListener('keydown', escape);
  return () => {
    document.removeEventListener('pointerdown', outside);
    document.removeEventListener('keydown', escape);
    box.remove();
  };
}
