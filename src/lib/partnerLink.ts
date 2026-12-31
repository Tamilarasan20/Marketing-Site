/** A partner's link is any page of this site with ?ref=CODE. The code is kept here and handed to the app's sign-in page. */
import { PARTNER } from '../app/data/partnerProgram';

const KEY = 'loraloop_partner_ref';
const SIGN_PAGE = /^https:\/\/app\.loraloop\.com\/sign(up|in)\b/;

/** The codes the app gives out: letters and digits. */
const clean = (code: string | null) => (code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);

function keepRef() {
  const code = clean(new URLSearchParams(window.location.search).get('ref'));
  if (code.length >= 4) localStorage.setItem(KEY, JSON.stringify({ code, until: Date.now() + PARTNER.linkDays * 86_400_000 }));
}

function savedRef(): string {
  const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { code?: string; until?: number } | null;
  return saved && Number(saved.until) > Date.now() ? clean(saved.code ?? '') : '';
}

/** The same address, with the partner's code when it leads to the app's sign-in or sign-up page. */
export function withPartner(href: string): string {
  try {
    const code = SIGN_PAGE.test(href) && savedRef();
    if (!code) return href;
    const url = new URL(href);
    url.searchParams.set('ref', code);
    return url.href;
  } catch {
    return href; // Storage can be blocked. Signing up has to work anyway.
  }
}

if (typeof document !== 'undefined') {
  try { keepRef(); } catch { /* Storage can be blocked. */ }
  const carry = (event: Event) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (link && SIGN_PAGE.test(link.href)) link.href = withPartner(link.href);
  };
  // pointerdown is early enough for a new tab; click covers the keyboard.
  document.addEventListener('pointerdown', carry, true);
  document.addEventListener('click', carry, true);
}
