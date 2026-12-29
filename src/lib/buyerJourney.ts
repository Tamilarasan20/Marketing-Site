// A selected use case indicates interest, not a verified customer type.
// Keep only the most recent selection in this tab. Never send form values.
const key = 'loraloop-audience';
const segments: Record<string, string> = {
  '/for-ecommerce': 'ecommerce', '/for-agencies': 'agency',
  '/for-media-buyers': 'performance', '/for-local-businesses': 'retail',
  '/integrations/shopify': 'shopify', '/integrations/woocommerce': 'woocommerce',
  '/free-meta-ads-audit': 'performance', '/for-saas': 'saas',
  '/for-marketing-teams': 'marketing',
};

function milestone(step: string, selection?: string, plan?: string) {
  try {
    if (selection) sessionStorage.setItem(key, selection);
    const audience = selection || sessionStorage.getItem(key) || 'unselected';
    window.minilytics?.('goal', 'buyer_' + step, { audience, plan, page: window.location.pathname });
  } catch { /* Storage and analytics are optional. */ }
}

let lastRoute: string | undefined;
export function buyerPage(path: string) {
  if (path === lastRoute) return;
  lastRoute = path;
  const route = path.replace(/\/$/, '');
  if (segments[route]) milestone('landing', segments[route]);
  if (route === '/pricing') milestone('pricing');
}

if (typeof document !== 'undefined') document.addEventListener('click', event => {
  const link = event.target instanceof Element && event.target.closest('a');
  if (!link) return;
  if (link.dataset.audience) milestone('interest', link.dataset.audience);
  if (link.hostname === 'app.loraloop.com' && link.pathname === '/signup') {
    milestone('signup_intent', undefined, link.dataset.mlGoalPlan);
  }
}, true);
