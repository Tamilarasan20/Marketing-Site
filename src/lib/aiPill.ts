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
  Grok: { logo: grokLogo, url: (q) => `https://grok.com/?q=${q}` },
  Muse: { logo: '/home-2/logos/muse.webp', url: (q) => `https://muse.ai/?q=${q}`, copy: true },
  Manus: { logo: '/home-2/logos/manus.svg', url: (q) => `https://manus.im/app?q=${q}`, copy: true },
  Kimi: { logo: '/home-2/logos/kimi.svg', url: (q) => `https://www.kimi.com/_prefill_chat?prefill_prompt=${q}&send_immediately=true` },
} satisfies Record<string, App>;

interface Options {
  /** For tracking, and for remembering that this pill was closed. */
  place: 'home' | 'site' | 'blog';
  label: string;
  close: string;
  question: string;
  /** Phones show the first two and keep the rest behind a button. */
  apps: (keyof typeof APPS)[];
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
export function mountAiPill({ place, label, close, question, apps, hidden }: Options): () => void {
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
    }, el('img', { src: app.logo, alt: '', width: '18', height: '18' }), name);
    if (app.copy) {
      link.addEventListener('click', () => {
        navigator.clipboard?.writeText(question).then(() => { text.textContent = `Question copied. Paste it in ${name}.`; }, () => {});
      });
    }
    return link;
  });

  const pill = el('aside', { class: 'ai-pill ai-pill-off', 'aria-label': label }, text, ...links);
  if (apps.length > 2) {
    const more = el('button', { type: 'button', class: 'ai-pill-more', 'aria-label': 'More AI apps', 'aria-expanded': 'false' }, icon('M4 10l4-4 4 4'));
    more.addEventListener('click', () => more.setAttribute('aria-expanded', String(pill.classList.toggle('ai-pill-open'))));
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
