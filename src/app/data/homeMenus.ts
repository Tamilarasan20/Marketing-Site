import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { LucideIcon } from 'lucide-react';
import { MENUS, type MenuItem, type MenuKey } from './menus';
import { a, esc, PRODUCTS, SPECIALISTS } from './siteLinks';

/** The header menus as HTML for Home 2, which has no React. vite.config.ts puts them in the page. */

const svg = (icon: LucideIcon) => renderToStaticMarkup(createElement(icon, { size: 18, strokeWidth: 1.7, 'aria-hidden': true }));

const row = ({ to, label, note, icon, img }: MenuItem) =>
  `<a href="${esc(to)}">${icon ? `<i>${svg(icon)}</i>` : `<img src="${img}" alt="" width="44" height="44">`}<span><b>${esc(label)}</b><small>${esc(note)}</small></span></a>`;

export const menuHtml = (key: MenuKey) => {
  const { heading, jobs, items, links, featured, featuredLink } = MENUS.find((m) => m.key === key)!;
  const main = key === 'product'
    ? `<p class="m-first">${heading}</p><div class="m-cards">${PRODUCTS.map(row).join('')}</div><div class="team"><p>On Lora's team</p>${SPECIALISTS.map(row).join('')}</div>`
    : `${jobs ? `<div class="team"><p>${jobs.heading}</p>${jobs.items.map(row).join('')}</div>` : ''}<p>${heading}</p><div class="m-items">${items.map(row).join('')}</div>${links ? `<div class="m-links">${links.map((g) => `<div><p>${g.heading}</p>${g.items.map(a).join('')}</div>`).join('')}</div>` : ''}`;
  return `<div class="mega"><div class="m-main">${main}</div><div class="m-side"><p>Featured</p>${featured.map((f) => `<a href="${esc(f.to)}"><b>${esc(f.title)}</b><small>${esc(f.note)}</small></a>`).join('')}<a class="m-more" href="${esc(featuredLink.to)}">${esc(featuredLink.label)}</a></div></div>`;
};
