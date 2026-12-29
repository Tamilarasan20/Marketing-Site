import { isTranslatedPath, localPath, SITE_LANGUAGES } from '../../i18n/site/languages';
import { segments } from './segments';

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
  { label: 'Lora', note: 'Your AI marketer for social, ads, search and email', to: '/lora', img: '/agents/lora.webp' },
  { label: 'Market Intelligence', note: 'AI answers, competitor ads, reviews and trends for your AI', to: '/market-intelligence', img: '/home-2/research.webp' },
];

export const SPECIALISTS: Product[] = [
  { label: 'Sam', note: 'Ads', to: '/ai-ads-manager', img: '/agents/sam.webp' },
  { label: 'Sophie', note: 'SEO and AI answers', to: '/ai-seo-geo-strategist', img: '/agents/sophie.webp' },
  { label: 'Elliot', note: 'Email', to: '/ai-email-marketer', img: '/agents/clara.webp' },
];

/** "Connect your AI" in the Resources menu: every integration, then a page for each AI app. */
export const CONNECT: Product[] = [
  { label: 'MCP', note: 'Every app and tool, one address', to: '/integrations', img: '/home-2/favicon.svg' },
  { label: 'Claude', note: 'Run your marketing from Claude', to: '/integrations/claude', img: '/home-2/logos/claude.svg' },
  { label: 'ChatGPT', note: 'Posts, ads and search in one chat', to: '/integrations/chatgpt', img: '/home-2/logos/chatgpt.webp' },
  { label: 'Muse', note: 'Let Meta’s AI agent do your marketing', to: '/integrations/muse', img: '/home-2/logos/muse.webp' },
];

export const RESOURCES: SiteLink[] = [
  { label: 'Shopify and your AI', to: '/integrations/shopify' },
  { label: 'WooCommerce and your AI', to: '/integrations/woocommerce' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Blog', to: '/blog' },
  { label: 'Free tools', to: '/tools' },
  { label: 'Comparisons', to: '/compare' },
  { label: 'Meta ads audit', to: '/free-meta-ads-audit' },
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
  { heading: 'Solutions', links: segments.map((s) => ({ label: s.menuLabel, to: s.slug })) },
  {
    heading: 'Resources',
    links: [
      { label: 'Integrations', to: '/integrations' },
      { label: 'Shopify and your AI', to: '/integrations/shopify' },
      { label: 'WooCommerce and your AI', to: '/integrations/woocommerce' },
      { label: 'Blog', to: '/blog' },
      { label: 'Free tools', to: '/tools' },
      { label: 'Comparisons', to: '/compare' },
      { label: 'Meta ads audit', to: '/free-meta-ads-audit' },
      { label: 'Product demo', to: '/demo' },
      { label: 'Docs', to: '/docs' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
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

export const COPYRIGHT = '© 2026 Orimoretail Pvt. Ltd.';

/** This page in every language, or the home page where the page exists in English only. */
export const languageLinks = (path: string) =>
  SITE_LANGUAGES.map((l) => ({ label: l.label, tag: l.tag, href: localPath(l.prefix && !isTranslatedPath(path) ? '/' : path, l) }));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const a = ({ label, to }: SiteLink) => `<a href="${esc(to)}"${to.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;

/** The light and dark switch. The script in dark-theme.ts makes it work, and site-footer.css shows the current choice. */
const themeButton = '<button type="button" class="site-foot-theme" aria-label="Switch between light and dark"><span>Light</span><span>Dark</span></button>';

/** The footer as HTML for Home 2. Keep the markup the same as components/Footer.tsx. */
export const footerHtml = () => `<footer class="site-foot"><div class="site-foot-in">
  <div class="site-foot-cols"><a class="site-foot-brand" href="/"><img src="/home-2/favicon.svg" alt="" width="26" height="26">Loraloop</a>
    ${FOOTER_COLUMNS.map((c) => `<div><p>${esc(c.heading)}</p><ul>${c.links.map((l) => `<li>${a(l)}</li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
  <nav class="site-foot-languages" aria-label="Language">${languageLinks('/').map((l) => `<a href="${l.href}" hreflang="${l.tag}" lang="${l.tag}" translate="no">${l.label}</a>`).join('')}</nav>
  <div class="site-foot-legal"><span>${COPYRIGHT}</span>${LEGAL_LINKS.map(a).join('')}${themeButton}</div>
</div></footer>`;

const withImage = (p: Product) => `<a href="${esc(p.to)}"><img src="${p.img}" alt="" width="44" height="44"><span><b>${esc(p.label)}</b><small>${esc(p.note)}</small></span></a>`;

/** The products as HTML for Home 2's menu. The team shows on small screens only, as in MobileNav. */
export const productsHtml = () =>
  `${PRODUCTS.map(withImage).join('')}<div class="team"><p>On Lora's team</p>${SPECIALISTS.map(withImage).join('')}</div>`;

/** The Solutions menu as HTML for Home 2. */
export const solutionsHtml = () =>
  segments.map((s) => `<a href="${esc(s.slug)}"><b>${esc(s.menuLabel)}</b><small>${esc(s.menuNote)}</small></a>`).join('');

/** The Resources menu as HTML for Home 2: the AI apps, then the plain links. */
export const resourcesHtml = () =>
  `<div><p>Connect your AI</p>${CONNECT.map((p) => `<a href="${esc(p.to)}"><img src="${p.img}" alt="" width="36" height="36"><span><b>${esc(p.label)}</b><small>${esc(p.note)}</small></span></a>`).join('')}</div><div><p>Resources</p>${RESOURCES.map(a).join('')}</div>`;
