import { getToolBySlug, type ToolCategory } from './toolsData';

/**
 * What a blog post or a free tool offers next: one offer per topic, picked from the page's address.
 * Used by the pages and by prerender.mjs. Prices follow PLANS in pricingPlans.ts: social, ads and
 * competitor tracking start on Starter; articles, search and email on Pro; client reports on Scale.
 * There is no free plan and no trial, so never promise one here.
 */
export interface Offer {
  title: string;
  body: string;
  price: string;
  /** What to ask for. Ends the line people paste into Claude or ChatGPT. */
  ask: string;
  more?: { to: string; label: string };
}

const STARTER = 'Plans from $39 a month. Cancel anytime.';
const PRO = 'Included in Pro, from $99 a month. Cancel anytime.';
const SCALE = 'Included in Scale, from $199 a month. Cancel anytime.';
const AUDIT = { to: '/free-meta-ads-audit', label: 'See everything it checks' };

const OFFERS = {
  tired_ads: {
    title: 'Let Loraloop find your tired ads.',
    body: 'Connect your Meta ad account. Loraloop shows which ads are wearing out, the spend at stake and what to change. Nothing changes until you approve it.',
    price: STARTER,
    ask: 'find my tired Meta ads',
    more: AUDIT,
  },
  new_ads: {
    title: 'Let Loraloop make your next ads.',
    body: 'Give it your product and brand. It writes the hooks and makes image and video ads. Only the ones you approve go live.',
    price: STARTER,
    ask: 'make 5 new ads for my best product',
  },
  meta_ads: {
    title: 'Let Loraloop check your Meta ads.',
    body: 'You get a score, the spend at stake each month and a ranked list of fixes. Nothing changes until you approve it.',
    price: STARTER,
    ask: 'audit my Meta ads and rank the fixes',
    more: AUDIT,
  },
  google_ads: {
    title: 'Let Loraloop check your Google Ads.',
    body: 'It finds search terms that waste money, low Quality Scores and budget problems, then ranks the fixes. Nothing changes until you approve it.',
    price: STARTER,
    ask: 'audit my Google Ads and find wasted spend',
  },
  competitors: {
    title: 'See the ads your competitors run.',
    body: 'Loraloop tracks their ads and tells you what changed, so you can plan your answer.',
    price: STARTER,
    ask: 'show me the ads my competitors are running',
  },
  client_reports: {
    title: 'Let Loraloop write your client reports.',
    body: 'Every client gets a separate workspace. Reports are written from live data and sent on your schedule.',
    price: SCALE,
    ask: "write this month's client report",
  },
  reports: {
    title: 'Get your marketing report written for you.',
    body: 'Connect your channels. Lora sends a short briefing every day: what changed, why, and what to do next.',
    price: STARTER,
    ask: 'tell me what changed in my marketing this week',
  },
  search: {
    title: 'Show up in Google and AI answers.',
    body: 'Loraloop finds the questions your buyers ask and writes the articles that answer them. You approve each one first.',
    price: PRO,
    ask: 'write an article that answers a question my buyers ask',
  },
  email: {
    title: 'Let Loraloop write your emails.',
    body: 'Welcome, launch and win-back emails in your brand voice, through Mailchimp or Klaviyo. Nothing is sent until you approve it.',
    price: PRO,
    ask: 'write a win-back email for my customers',
  },
  social: {
    title: 'Let Loraloop write and schedule your posts.',
    body: 'Posts for 14 social channels in your brand voice, planned in one calendar. You approve them first.',
    price: STARTER,
    ask: 'plan a week of posts for my brand',
  },
  local: {
    title: 'Get found by people near you.',
    body: 'Loraloop writes your posts and drafts ads for people in your area. You approve everything before it goes live.',
    price: STARTER,
    ask: "plan this week's marketing for my local business",
  },
  general: {
    title: 'Give this work to Loraloop.',
    body: 'Say what you need in plain words. It plans, writes and publishes your posts, articles, emails and ads. You approve everything first.',
    price: 'Plans from $39 a month. SEO and email start on Pro, $99.',
    ask: 'plan my marketing for this week',
  },
} satisfies Record<string, Offer>;

export type Topic = keyof typeof OFFERS;
export type TopicOffer = Offer & { topic: Topic };

export function offerPricing(offer: Offer) {
  if (offer.price === SCALE) return '/pricing#scale';
  if (offer.price === PRO) return '/pricing#pro';
  if (offer.price === STARTER) return '/pricing#starter';
  return '/pricing';
}

/** First match wins, so the narrow topics come before the wide ones. */
const BY_SLUG: [RegExp, Topic][] = [
  [/client-report|post-mortem/, 'client_reports'],
  [/creative-(fatigue|testing|diversity)|creatives-to-test|hook-rate|winners-stop/, 'tired_ads'],
  [/competitor/, 'competitors'],
  [/google-ads|performance-max|smart-bidding|ai-max-for/, 'google_ads'],
  [/creative|ugc|ad-copy|facebook-ad-|ad-to-landing/, 'new_ads'],
  [/meta-ad|facebook|instagram-ads|media-buyer|performance-marketing|roas|madgicx/, 'meta_ads'],
  [/(^|-)local-|google-reviews|business-profile|cleaning-business|real-estate|appointments/, 'local'],
  [/email|retention|churn|trial-to-paid|annual-plan/, 'email'],
  [/(^|-)(seo|geo|aeo)(-|$)|generative-engine|answer-engine|ai-(search|overviews|visibility|citations)|llms-txt|schema-markup|by-chatgpt|(chatgpt|for)-(search|perplexity)|zero-click|content-(clusters|velocity|refresh|brief)|internal-linking|google-ranking|blog-writing|keyword/, 'search'],
  [/report|benchmark|attribution|(^|-)roi(-|$)/, 'reports'],
  [/social|buffer|hootsuite|postiz|post-bridge|tiktok|repurpos|content-(calendar|marketing)/, 'social'],
];

const BY_CATEGORY: Partial<Record<ToolCategory, Topic>> = {
  Advertising: 'new_ads',
  SEO: 'search',
  Blog: 'search',
  'Social Media': 'social',
  Video: 'social',
  Email: 'email',
};

/** Tools whose result leads somewhere more exact than their category does. */
const BY_TOOL: Record<string, { topic: Topic; title: string }> = {
  'hook-generator': { topic: 'new_ads', title: 'Let Loraloop turn your hooks into ads.' },
  'blog-title-generator': { topic: 'search', title: 'Let Loraloop write the whole article.' },
  'content-pillars': { topic: 'social', title: 'Let Loraloop turn your pillars into posts.' },
  'social-calendar': { topic: 'social', title: 'Let Loraloop fill your calendar.' },
  'bio-generator': { topic: 'social', title: 'Let Loraloop post for you in the same voice.' },
  'brand-voice': { topic: 'general', title: 'Get every post, email and ad in your brand voice.' },
  'marketing-strategy': { topic: 'general', title: 'Let Loraloop do the work in your plan.' },
  'landing-page-copy': { topic: 'general', title: 'Let Loraloop bring people to your page.' },
  'product-description': { topic: 'general', title: 'Turn your product into ads, posts and emails.' },
};

const matching = (slug: string) => BY_SLUG.find(([pattern]) => pattern.test(slug))?.[1];

export function blogOffer(slug: string): TopicOffer {
  const topic = matching(slug) ?? 'general';
  return { topic, ...OFFERS[topic] };
}

export function toolOffer(slug: string): TopicOffer {
  const exact = BY_TOOL[slug];
  const category = getToolBySlug(slug)?.category;
  const topic = exact?.topic ?? matching(slug) ?? (category && BY_CATEGORY[category]) ?? 'general';
  return { topic, ...OFFERS[topic], ...(exact && { title: exact.title }) };
}

/** The same line as in "Pick your AI" on the home page. */
export const SETUP_PROMPT = 'Help me connect Loraloop, an AI marketing tool, to this app. The guide is at https://loraloop.com/llms.txt. Show me the steps first and ask before you change anything.';

/** The line, plus what to do once it is set up. */
export const setupLine = ({ ask }: Offer) => `${SETUP_PROMPT} Once it is connected, ${ask}.`;
