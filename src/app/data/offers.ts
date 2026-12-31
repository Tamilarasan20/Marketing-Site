import { getToolBySlug, type ToolCategory } from './toolsData';

/**
 * What a blog post or a free tool offers next: one offer per topic, picked from the page's address.
 * Used by the pages and by prerender.mjs. Prices follow PLANS in pricingPlans.ts: social, email and
 * competitor tracking start on Starter; ads, articles and search on Pro; client reports on Scale.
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
    price: PRO,
    ask: 'find my tired Meta ads',
    more: AUDIT,
  },
  new_ads: {
    title: 'Let Loraloop make your next ads.',
    body: 'Give it your product and brand. It writes the hooks and makes image and video ads. Only the ones you approve go live.',
    price: PRO,
    ask: 'make 5 new ads for my best product',
  },
  meta_ads: {
    title: 'Let Loraloop check your Meta ads.',
    body: 'You get a score, the spend at stake each month and a ranked list of fixes. Nothing changes until you approve it.',
    price: PRO,
    ask: 'audit my Meta ads and rank the fixes',
    more: AUDIT,
  },
  google_ads: {
    title: 'Let Loraloop check your Google Ads.',
    body: 'It finds search terms that waste money, low Quality Scores and budget problems, then ranks the fixes. Nothing changes until you approve it.',
    price: PRO,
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
    price: STARTER,
    ask: 'write a win-back email for my customers',
  },
  email_flows: {
    title: 'Let Loraloop build your cart emails.',
    body: 'Cart reminders, welcome and win-back flows in your brand voice, with Klaviyo, Mailchimp or our own newsletter. Nothing is sent until you turn it on.',
    price: PRO,
    ask: 'build an abandoned cart email flow for my store',
  },
  social: {
    title: 'Let Loraloop write and schedule your posts.',
    body: 'Connect 55+ social apps. Posts are written in your brand voice and planned in one calendar. You approve them first.',
    price: STARTER,
    ask: 'plan a week of posts for my brand',
  },
  local: {
    title: 'Get found by people near you.',
    body: 'Loraloop writes posts and emails for people in your area. You approve everything before it goes live.',
    price: STARTER,
    ask: "plan this week's marketing for my local business",
  },
  general: {
    title: 'Give this work to Loraloop.',
    body: 'Say what you need in plain words. It plans, writes and publishes your posts, articles, emails and ads. You approve everything first.',
    price: 'Plans from $39 a month. Ads and SEO start on Pro, $99.',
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
  [/creative-testing-tools|creatives-to-test/, 'new_ads'],
  [/google-ads-competitor/, 'google_ads'],
  [/creative-(fatigue|testing|diversity)|hook-rate|winners-stop/, 'tired_ads'],
  [/competitor/, 'competitors'],
  [/google-ads|performance-max|smart-bidding|ai-max-for/, 'google_ads'],
  [/creative|ugc|ad-copy|facebook-ad-|ad-to-landing/, 'new_ads'],
  [/meta-ad|facebook|instagram-ads|media-buyer|performance-marketing|roas|madgicx/, 'meta_ads'],
  [/(^|-)local-|google-reviews|business-profile|cleaning-business|real-estate|appointments/, 'local'],
  [/abandoned-cart/, 'email_flows'],
  [/email|retention|churn|trial-to-paid|annual-plan/, 'email'],
  [/(^|-)(seo|geo|aeo)(-|$)|generative-engine|answer-engine|ai-(search|overviews|visibility|citations)|agentic-commerce|llms-txt|schema-markup|by-chatgpt|(chatgpt|for)-(search|perplexity)|zero-click|content-(clusters|velocity|refresh|brief)|internal-linking|google-ranking|blog-writing|keyword/, 'search'],
  [/report|benchmark|attribution|^utm-|(^|-)roi(-|$)/, 'reports'],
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

const matching = (slug: string) => BY_SLUG.find(([pattern]) => pattern.test(slug))?.[1];

export function blogOffer(slug: string): TopicOffer {
  const topic = matching(slug) ?? 'general';
  return { topic, ...OFFERS[topic] };
}

/** A small box near the top of a post, right after its quick answer. Without `to`, the button opens sign-up and the offer's price shows. */
export interface EarlyStep {
  title: string;
  body: string;
  button: string;
  to?: string;
}

const EARLY_STEPS: Record<string, EarlyStep> = {
  'best-ai-for-google-ads-2026': {
    title: 'Find the searches wasting your money.',
    body: 'Paste your search terms report into our free tool. It runs in your browser, with no sign-up.',
    button: 'Check my search terms',
    to: '/tools/google-ads-wasted-spend-finder',
  },
  'ai-marketing-agents-multi-agent-campaigns': {
    title: 'See the agents do a real job.',
    body: 'Watch how Loraloop goes from one request to finished work that waits for your approval.',
    button: 'Watch the demo',
    to: '/demo',
  },
  'best-ai-tools-for-meta-ads-2026': {
    title: 'No media buyer? Let Loraloop check your ads every day.',
    body: 'It ranks what to fix in your Meta ads. Nothing changes until you approve it.',
    button: 'Check my Meta ads',
  },
  'best-ad-creative-testing-tools-dtc': {
    title: 'Get your next test ads made for you.',
    body: 'Loraloop makes image and video ads for your brand. Only the ones you approve go live.',
    button: 'Make my test ads',
  },
  'creative-fatigue-meta-ads-detect-and-fix': {
    title: 'See which of your ads are wearing out.',
    body: 'Connect your Meta ad account. Loraloop finds tired ads and drafts the replacements for you to approve.',
    button: 'Find my tired ads',
  },
  'google-ads-competitor-research': {
    title: 'Get your own Google Ads checked too.',
    body: 'Loraloop finds wasted spend and the searches where other ads outrank yours, then ranks the fixes.',
    button: 'Check my Google Ads',
  },
  'how-many-ad-creatives-to-test-per-week': {
    title: 'Work out your own number.',
    body: 'Enter your spend and cost per sale in our free calculator to see how many ads you can test.',
    button: 'Open the calculator',
    to: '/tools/creative-testing-calculator',
  },
};

export const earlyStep = (slug: string): EarlyStep | undefined => EARLY_STEPS[slug];

/** Right under a free tool's result: what Loraloop does next, on a paid plan. The price comes from toolOffer. */
const FINISH_STEPS: Record<string, EarlyStep> = {
  'aeo-checker': {
    title: 'Now give AI something to quote.',
    body: 'Loraloop finds the questions your buyers ask and writes the articles that answer them. You approve each one first.',
    button: 'Get my articles written',
  },
  'schema-markup-generator': {
    title: 'Markup helps. Good answers get quoted.',
    body: 'Loraloop finds the questions your buyers ask and writes the articles that answer them. You approve each one first.',
    button: 'Get my articles written',
  },
  'robots-txt-tester': {
    title: 'Let the bots in, then give them something to quote.',
    body: 'Loraloop finds the questions your buyers ask and writes the articles that answer them. You approve each one first.',
    button: 'Get my articles written',
  },
  'utm-builder': {
    title: 'Let Loraloop read the results for you.',
    body: 'Connect your channels. Lora sends a short briefing every day: what changed, why, and what to do next.',
    button: 'Get my daily briefing',
  },
};

export const finishStep = (slug: string): EarlyStep | undefined => FINISH_STEPS[slug];

export function toolOffer(slug: string): TopicOffer {
  const category = getToolBySlug(slug)?.category;
  const topic = matching(slug) ?? (category && BY_CATEGORY[category]) ?? 'general';
  return { topic, ...OFFERS[topic] };
}

/** The same line as in "Pick your AI" on the home page. */
export const SETUP_PROMPT = 'Help me connect Loraloop, an AI marketing tool, to this app. The guide is at https://loraloop.com/llms.txt. Show me the steps first and ask before you change anything.';

/** The line, plus what to do once it is set up. */
export const setupLine = ({ ask }: Offer) => `${SETUP_PROMPT} Once it is connected, ${ask}.`;
