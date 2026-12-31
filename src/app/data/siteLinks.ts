import { isTranslatedPath, localPath, SITE_LANGUAGES } from '../../i18n/site/languages';
import { segments } from './segments';
import { SOLUTIONS } from './solutions';

/**
 * The Product menu and the footer, shared by the React pages (Header, MobileNav, Footer) and the
 * standalone Home 2 page, where vite.config.ts fills them in at build time.
 */

export interface SiteLink {
  label: string;
  to: string;
}

export interface Product extends SiteLink {
  note: string;
  img: string;
}

export const PRODUCTS: Product[] = [
  { label: 'Lora', note: 'Your AI marketer for AI answers, SEO, social, ads and email', to: '/lora', img: '/mascots/lora.webp' },
  { label: 'AI answers', note: 'See if ChatGPT, Claude and Gemini name your brand', to: '/aeo', img: '/mascots/sophie.webp' },
  { label: 'Market Intelligence', note: 'AI answers, competitor ads, reviews and trends for your AI', to: '/market-intelligence', img: '/mascots/nora.webp' },
  { label: 'Creator campaigns', note: 'Find creators, check their followers and track results', to: '/creators', img: '/mascots/remy.webp' },
  { label: 'Organic marketing', note: 'One idea for search, social, email and creators', to: '/organic-marketing', img: '/mascots/buzz.webp' },
];

export const SPECIALISTS: Product[] = [
  { label: 'Sam', note: 'Ads', to: '/ai-ads-manager', img: '/mascots/sam.webp' },
  { label: 'Sophie', note: 'SEO and AI answers', to: '/ai-seo-geo-strategist', img: '/mascots/sophie.webp' },
  { label: 'Elliot', note: 'Email', to: '/ai-email-marketer', img: '/mascots/elliot.webp' },
  { label: 'Remy', note: 'Creators', to: '/creators', img: '/mascots/remy.webp' },
];

/** "By job" in the Solutions menu, in the order of the /solutions page. */
export const SOLUTION_JOBS: Product[] = [
  ...SOLUTIONS.filter((s) => !s.early).map((s) => ({ label: s.short, note: s.who[0]!.toUpperCase() + s.who.slice(1), to: s.to, img: `/mascots/${s.who}.webp` })),
  { label: 'All solutions', note: 'Every job', to: '/solutions', img: '/mascots/lora.webp' },
];

/** "Connect your AI" in the Resources menu: every integration, then a page for each AI app. */
export const CONNECT: Product[] = [
  { label: 'MCP', note: 'Every app and tool, one address', to: '/integrations', img: '/home-2/favicon.svg' },
  { label: 'Claude', note: 'Run your marketing from Claude', to: '/integrations/claude', img: '/home-2/logos/claude.svg' },
  { label: 'ChatGPT', note: 'Posts, ads and search in one chat', to: '/integrations/chatgpt', img: '/home-2/logos/chatgpt.webp' },
  { label: 'Muse', note: 'Let Meta’s AI agent do your marketing', to: '/integrations/muse', img: '/home-2/logos/muse.webp' },
];

export const RESOURCES: SiteLink[] = [
  { label: 'Bring your own AI', to: '/bring-your-own-ai' },
  { label: 'Shopify and your AI', to: '/integrations/shopify' },
  { label: 'WooCommerce and your AI', to: '/integrations/woocommerce' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Blog', to: '/blog' },
  { label: 'Marketing tools', to: '/tools' },
  { label: 'Comparisons', to: '/compare' },
  { label: 'Free Meta ads audit', to: '/free-meta-ads-audit' },
  { label: 'Product demo', to: '/demo' },
];

export const FOOTER_COLUMNS: { heading: string; links: SiteLink[] }[] = [
  {
    heading: 'Product',
    links: [
      ...PRODUCTS.map(({ label, to }) => ({ label, to })),
      { label: 'Sam, ads', to: '/ai-ads-manager' },
      { label: 'Sophie, SEO and AI answers', to: '/ai-seo-geo-strategist' },
      { label: 'Elliot, email', to: '/ai-email-marketer' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Enterprise', to: '/enterprise' },
    ],
  },
  { heading: 'Solutions', links: [{ label: 'All solutions', to: '/solutions' }, ...segments.map((s) => ({ label: s.menuLabel, to: s.slug }))] },
  {
    heading: 'Resources',
    links: [
      { label: 'New Year offer', to: '/new-year' },
      { label: 'Integrations', to: '/integrations' },
      { label: 'Bring your own AI', to: '/bring-your-own-ai' },
      { label: 'Shopify and your AI', to: '/integrations/shopify' },
      { label: 'WooCommerce and your AI', to: '/integrations/woocommerce' },
      { label: 'Blog', to: '/blog' },
      { label: 'Marketing tools', to: '/tools' },
      { label: 'Comparisons', to: '/compare' },
      { label: 'Free Meta ads audit', to: '/free-meta-ads-audit' },
      { label: 'Product demo', to: '/demo' },
      { label: 'Docs', to: '/docs' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Partner program', to: '/partners' },
      { label: 'LinkedIn', to: 'https://www.linkedin.com/company/loraloop/' },
      { label: 'Instagram', to: 'https://www.instagram.com/loraloop_ai' },
      { label: 'X', to: 'https://x.com/TKtamilarasan2' },
    ],
  },
];

export const LEGAL_LINKS: SiteLink[] = [
  { label: 'Terms', to: '/terms' },
  { label: 'Privacy', to: '/privacy-policy' },
  { label: 'Data deletion', to: '/data-deletion' },
];

/** Plain files for AI assistants. prerender.mjs writes them, so they open on the published site only. */
export const AI_FILES = ['llms.txt', 'llms-full.txt', 'skills.md'];

/** On the footer's "Onboard your agent" button. */
export const AGENT_LOGOS = ['/home-2/logos/chatgpt-white.svg', '/home-2/logos/claude.svg', '/home-2/logos/gemini.svg'];

export const COPYRIGHT = '© 2026 Orimoretail Pvt. Ltd.';

/** This page in every language, or the home page where the page exists in English only. */
export const languageLinks = (path: string) =>
  SITE_LANGUAGES.map((l) => ({ label: l.label, tag: l.tag, href: localPath(l.prefix && !isTranslatedPath(path) ? '/' : path, l) }));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const a = ({ label, to }: SiteLink) => `<a href="${esc(to)}"${to.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;

/** The light and dark switch. The script in dark-theme.ts makes it work, and site-footer.css shows the current choice. */
const themeButton = '<button type="button" class="site-foot-theme" aria-label="Switch between light and dark"><span>Light</span><span>Dark</span></button>';

/** The footer as HTML for Home 2. Keep the markup the same as components/Footer.tsx. home2.ts shows the status. */
export const footerHtml = () => `<footer class="site-foot"><div class="site-foot-in">
  <div class="site-foot-cols"><a class="site-foot-brand" href="/"><img src="/home-2/favicon.svg" alt="" width="26" height="26">Loraloop</a>
    ${FOOTER_COLUMNS.map((c) => `<div><p>${esc(c.heading)}</p><ul>${c.links.map((l) => `<li>${a(l)}</li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
  <div class="site-foot-row">
    <nav class="site-foot-links" aria-label="Language">${languageLinks('/').map((l) => `<a href="${l.href}" hreflang="${l.tag}" lang="${l.tag}" translate="no">${l.label}</a>`).join('')}</nav>
    ${themeButton}
  </div>
  <div class="site-foot-row">
    <div class="site-foot-links site-foot-files"><p><span>RSS</span><a href="/rss.xml">Blog</a></p><p><span>For AI assistants</span>${AI_FILES.map((f) => `<a href="/${f}" translate="no">${f}</a>`).join('')}</p></div>
    <div class="site-foot-links">${LEGAL_LINKS.map(a).join('')}</div>
  </div>
  <div class="site-foot-end">
    <span>${COPYRIGHT}</span>
    <span class="site-foot-status" title="Some systems are having problems" hidden>All systems operational</span>
    <a class="site-foot-agent" href="/integrations" data-ml-goal="footer_onboard_agent"><span>${AGENT_LOGOS.map((logo) => `<img src="${logo}" alt="" width="16" height="16">`).join('')}</span><b>Onboard your agent</b></a>
  </div>
</div></footer>`;

const withImage = (p: Product) => `<a href="${esc(p.to)}"><img src="${p.img}" alt="" width="44" height="44"><span><b>${esc(p.label)}</b><small>${esc(p.note)}</small></span></a>`;

/** The products as HTML for Home 2's menu. The team shows on small screens only, as in MobileNav. */
export const productsHtml = () =>
  `${PRODUCTS.map(withImage).join('')}<div class="team"><p>On Lora's team</p>${SPECIALISTS.map(withImage).join('')}</div>`;

/** The Solutions menu as HTML for Home 2. */
export const solutionsHtml = () =>
  `<div class="jobs"><p>By job</p>${SOLUTION_JOBS.map(withImage).join('')}</div><p>By team</p>${segments.map((s) => `<a href="${esc(s.slug)}"><b>${esc(s.menuLabel)}</b><small>${esc(s.menuNote)}</small></a>`).join('')}`;

/** The Resources menu as HTML for Home 2: the AI apps, then the plain links. */
export const resourcesHtml = () =>
  `<div><p>Connect your AI</p>${CONNECT.map((p) => `<a href="${esc(p.to)}"><img src="${p.img}" alt="" width="36" height="36"><span><b>${esc(p.label)}</b><small>${esc(p.note)}</small></span></a>`).join('')}</div><div><p>Resources</p>${RESOURCES.map(a).join('')}</div>`;
