// Run with Node 22.18+ and the path to a local Loraloop app checkout.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { actionCosts } from '../src/app/data/creditCosts.ts';
import { checkoutLink, PLANS } from '../src/app/data/pricingPlans.ts';

const root = process.argv[2];
assert(root, 'Usage: node scripts/check-billing.mjs <path to Loraloop-Main>');
const catalog = file => import(pathToFileURL(resolve(root, 'apps/web/src/features/billing/lib', file)));
const { PRICING_PLANS } = await catalog('plans.ts');
const { CREDIT_ACTIONS } = await catalog('creditCosts.ts');
assert.deepEqual(PLANS.map(p => p.id), PRICING_PLANS.map(p => p.id));
for (const plan of PLANS) {
  const app = PRICING_PLANS.find(p => p.id === plan.id);
  assert.equal(plan.name, app.name);
  assert.deepEqual(plan.tiers, app.tiers.map(({ credits, prices }) => ({ credits, prices })));
  assert.deepEqual(plan.seatAddon, app.seatAddon);
  for (const period of ['monthly', 'annual']) {
    const link = new URL(checkoutLink(plan, period));
    assert.equal(link.origin + link.pathname, 'https://app.loraloop.com/signup');
    assert.deepEqual(Object.fromEntries(link.searchParams), { plan: app.id, period, tier: '0' });
  }
}
const appKeys = {
  post: 'SocialPost', image: 'ImageStandard', creative: 'AdCreative', article: 'BlogArticle',
  seo: 'SeoArticle', ad: 'GeneratedAd', email: 'EmailCampaign', slides: 'TiktokSlideshow',
  fast: 'VideoFast', happyWan: 'VideoHappyWan', premium: 'VideoPremiumTier',
};
for (const [key, cost] of Object.entries(actionCosts)) {
  const app = CREDIT_ACTIONS.find(a => a.labelKey === 'plans.action' + appKeys[key]);
  assert.equal(cost.creditsEach, app?.creditsEach, cost.label);
  if (app.clipSec) assert(cost.label.includes('(' + app.clipSec + 's)'));
}
console.log('Plan tiers, seats, checkout URLs and action costs match the app catalog.');
