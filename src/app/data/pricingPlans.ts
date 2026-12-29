// ─── Types ────────────────────────────────────────────────────────────────────
export type BillingPeriod = "monthly" | "annual";

interface Tier {
  /** Monthly AI credits. */
  credits: number;
  /** USD: monthly = per month; annual = per year (25% off: 12 × monthly × 0.75). */
  prices: { monthly: number; annual: number };
}

/** Extra team seats on Pro and Scale: +200 credits a seat. An extra brand costs the same. */
interface SeatAddon {
  creditsPerSeat: number;
  max: number;
  prices: { monthly: number; annual: number };
}

interface FeatureGroup {
  title: string;
  features: string[];
  /** Files in /home-2/logos of the tools this group names. */
  logos?: string[];
  /** What the customer has to connect first. */
  note?: string;
}

export interface Plan {
  /** App plan key (Pro is GROWTH in the app). */
  id: "STARTER" | "GROWTH" | "SCALE";
  name: string;
  badge?: string;
  description: string;
  /** Seats · brands line under the credits. */
  meta: string;
  highlighted?: boolean;
  seatAddon?: SeatAddon;
  tiers: Tier[];
  featuresIntro: string;
  /** Always open on the card. Only what this plan adds to the one before it; COMPARE has every line. */
  groups: FeatureGroup[];
  /** Faces on the card (files in /agents) and what they say. Sam (ads) and Elliot (email) start on Pro. */
  team: { faces: string[]; label: string };
}

export const SEAT_ADDON: SeatAddon = { creditsPerSeat: 200, max: 10, prices: { monthly: 39, annual: 351 } };

/** Lora, Sophie, Sam and Elliot (Elliot's picture is clara.webp). */
export const FULL_TEAM = ["lora", "sophie", "sam", "clara"];

const SEARCH_CONSOLE_NOTE = "Page improvements, weekly checks and keyword gaps need Google Search Console.";

// ─── Plan data — mirrors apps/web/src/features/billing/lib/plans.ts in Loraloop-Main-App ───
// Starter is social, content and SEO/GEO only; paid ads and email marketing start on Pro.
export const PLANS: Plan[] = [
  {
    id: "STARTER",
    name: "Starter",
    badge: "Essentials",
    description: "For stores and small brands growing through search and social.",
    meta: "1 seat · 3 brands",
    team: { faces: ["lora", "sophie"], label: "Lora and Sophie" },
    tiers: [
      { credits: 200, prices: { monthly: 39, annual: 351 } },
      { credits: 300, prices: { monthly: 59, annual: 531 } },
      { credits: 400, prices: { monthly: 79, annual: 711 } },
    ],
    featuresIntro: "Key features",
    groups: [
      { title: "Social & content", logos: ["instagram.svg", "facebook.svg", "tiktok.svg", "linkedin.svg"], features: [
        "Posts for 19 channels, one calendar",
        "Every Friday, a post plan for you to approve",
        "Images, carousels and TikTok slideshows",
        "AI videos up to 30 seconds",
        "Comment inbox with AI reply drafts",
      ] },
      { title: "SEO & AI search", logos: ["google.svg", "search-console.svg"], note: SEARCH_CONSOLE_NOTE, features: [
        "Articles written for Google and AI answers",
        "See how AI answers describe your brand",
        "Page improvements drafted every week",
        "Weekly checks for indexing, speed and crawl errors",
        "Weekly competitor keyword gap reports",
      ] },
      { title: "Market research", features: [
        "Keyword volume, rankings and backlinks",
        "Customer reviews and social trends",
      ] },
      { title: "Strategy & reports", features: [
        "Marketing plan built on your data",
        "Daily briefing with what to do next",
        "Performance dashboard and PDF reports",
      ] },
      { title: "Integrations", logos: ["shopify.svg", "google-analytics.svg", "claude.svg", "chatgpt.webp"], features: [
        "Connect 4,000+ apps",
        "Shopify and Google Analytics",
        "Works in Claude and ChatGPT",
      ] },
    ],
  },
  {
    id: "GROWTH",
    name: "Pro",
    description: "For stores and marketers running paid ads and email.",
    meta: "2 seats · 5 brands",
    team: { faces: FULL_TEAM, label: "Sam and Elliot join" },
    highlighted: true,
    seatAddon: SEAT_ADDON,
    tiers: [
      { credits: 700,  prices: { monthly: 99,  annual: 891 } },
      { credits: 900,  prices: { monthly: 129, annual: 1161 } },
      { credits: 1100, prices: { monthly: 159, annual: 1431 } },
    ],
    featuresIntro: "Everything in Starter, plus",
    groups: [
      { title: "Paid ads", logos: ["google-ads.svg", "meta-ads.svg", "tiktok-ads.svg", "linkedin.svg"], features: [
        "Google, Meta, TikTok and LinkedIn ads",
        "Shopping and Performance Max campaigns",
        "Lookalike and customer list audiences",
        "Product videos and AI presenter ads",
        "Competitor ad tracking",
      ] },
      { title: "Ad spend control", features: [
        "Ads go live only after you approve",
        "Audit that finds wasted ad spend",
        "Budget adjusted nightly across Google, Meta and TikTok",
        "Spend caps and tired-ad alerts",
        "A/B tests and automatic pausing",
        "Daily ads report",
      ] },
      { title: "Email marketing", logos: ["mailchimp.png", "klaviyo.svg"], features: [
        "Campaigns and flows in your brand voice",
        "Welcome, abandoned cart and win-back email templates",
        "Sent through Mailchimp or Klaviyo",
      ] },
      { title: "SEO & AI search", logos: ["wordpress.png", "web.svg"], features: [
        "Page improvements drafted every day",
        "Publish to WordPress and Webflow",
      ] },
      { title: "Team & reports", features: [
        "Team roles and scheduled reports",
        "Slack, Teams and Discord updates",
      ] },
    ],
  },
  {
    id: "SCALE",
    name: "Scale",
    badge: "Multi-brand",
    description: "For agencies and teams running many brands.",
    meta: "5 seats · unlimited brands",
    team: { faces: FULL_TEAM, label: "The full team" },
    seatAddon: SEAT_ADDON,
    tiers: [
      { credits: 2000, prices: { monthly: 199, annual: 1791 } },
      { credits: 3000, prices: { monthly: 299, annual: 2691 } },
      { credits: 4000, prices: { monthly: 399, annual: 3591 } },
    ],
    featuresIntro: "Everything in Pro, plus",
    groups: [
      { title: "Clients & brands", features: [
        "Unlimited brands",
        "A separate workspace for every client",
        "Every client's ads in one view",
        "Audit every client's ad account at once",
        "AI usage for every client",
        "Scheduled reports sent to your clients",
      ] },
      { title: "Seats & credits", features: [
        "Five team seats included",
        "Up to 4,000 credits a month when you need more",
      ] },
      { title: "Support", features: ["Priority support"] },
    ],
  },
];

export const ENTERPRISE_FEATURES = [
  "Unlimited brands and team seats",
  "Custom AI credits every month",
  "Approval rules by brand and teammate",
  "Custom integrations and API",
  "Success manager and onboarding",
  "Agreed response times (SLA)",
];

/** true = included, false = not part of the plan, text = the amount, ADDON = the add-on price. Starter, Pro, Scale, Enterprise. */
export type CompareCell = boolean | string;
export const ADDON = "add-on";
export interface CompareRow { label: string; cells: [CompareCell, CompareCell, CompareCell, CompareCell] }

const ALL: CompareRow["cells"] = [true, true, true, true];
const FROM_PRO: CompareRow["cells"] = [false, true, true, true];
const FROM_SCALE: CompareRow["cells"] = [false, false, true, true];
const ENTERPRISE_ONLY: CompareRow["cells"] = [false, false, false, true];

// The app's own table (CompareFeatures.tsx) marks the same plans; change both together.
export const COMPARE: { title: string; note?: string; rows: CompareRow[] }[] = [
  { title: "Credits, seats and brands", rows: [
    { label: "AI credits a month", cells: ["200", "700", "2,000", "Custom"] },
    { label: "Team seats", cells: ["1", "2", "5", "Unlimited"] },
    { label: "Brands", cells: ["3", "5", "Unlimited", "Unlimited"] },
    { label: "Extra seat", cells: [false, ADDON, ADDON, "Included"] },
    { label: "Extra brand", cells: [ADDON, ADDON, "Included", "Included"] },
  ] },
  { title: "Social & content", rows: [
    { label: "Posts for 19 channels, one calendar", cells: ALL },
    { label: "Every Friday, a post plan for you to approve", cells: ALL },
    { label: "Images, carousels and TikTok slideshows", cells: ALL },
    { label: "AI videos up to 30 seconds", cells: ALL },
    { label: "Comment inbox with AI reply drafts", cells: ALL },
    { label: "One post adapted for every channel", cells: ALL },
  ] },
  { title: "SEO & AI search", note: SEARCH_CONSOLE_NOTE, rows: [
    { label: "Articles written for Google and AI answers", cells: ALL },
    { label: "See how AI answers describe your brand", cells: ALL },
    { label: "Page improvements drafted", cells: ["Weekly", "Daily", "Daily", "Every few hours"] },
    { label: "Weekly checks for indexing, speed and crawl errors", cells: ALL },
    { label: "Weekly competitor keyword gap reports", cells: ALL },
    { label: "Publish to WordPress and Webflow", cells: FROM_PRO },
  ] },
  { title: "Market research", rows: [
    { label: "Keyword volume, rankings and backlinks", cells: ALL },
    { label: "Customer reviews and social trends", cells: ALL },
    { label: "Sites cited in Google AI Overviews", cells: ALL },
  ] },
  { title: "Paid ads", rows: [
    { label: "Google, Meta, TikTok and LinkedIn ads", cells: FROM_PRO },
    { label: "Shopping and Performance Max campaigns", cells: FROM_PRO },
    { label: "Lookalike and customer list audiences", cells: FROM_PRO },
    { label: "Ready-to-launch ad creatives", cells: FROM_PRO },
    { label: "Product videos and AI presenter ads", cells: FROM_PRO },
    { label: "Ads go live only after you approve", cells: FROM_PRO },
    { label: "Audit that finds wasted ad spend", cells: FROM_PRO },
    { label: "Budget adjusted nightly across Google, Meta and TikTok", cells: FROM_PRO },
    { label: "Spend caps and tired-ad alerts", cells: FROM_PRO },
    { label: "A/B tests and automatic pausing", cells: FROM_PRO },
    { label: "Competitor ad tracking", cells: FROM_PRO },
    { label: "Daily ads report", cells: FROM_PRO },
  ] },
  { title: "Email marketing", rows: [
    { label: "Campaigns and flows in your brand voice", cells: FROM_PRO },
    { label: "Welcome, abandoned cart and win-back email templates", cells: FROM_PRO },
    { label: "Sent through Mailchimp or Klaviyo", cells: FROM_PRO },
  ] },
  { title: "Strategy & reports", rows: [
    { label: "Marketing plan built on your data", cells: ALL },
    { label: "Daily briefing with what to do next", cells: ALL },
    { label: "Performance dashboard and PDF reports", cells: ALL },
    { label: "Scheduled reports", cells: FROM_PRO },
    { label: "Reports sent to your clients", cells: FROM_SCALE },
    { label: "Every client's ads in one view", cells: FROM_SCALE },
    { label: "Audit every client's ad account at once", cells: FROM_SCALE },
    { label: "AI usage for every client", cells: FROM_SCALE },
  ] },
  { title: "Team & support", rows: [
    { label: "You approve before anything goes live", cells: ALL },
    { label: "Team roles", cells: FROM_PRO },
    { label: "Slack, Teams and Discord updates", cells: FROM_PRO },
    { label: "Approval rules by brand and teammate", cells: ENTERPRISE_ONLY },
    { label: "Priority support", cells: FROM_SCALE },
    { label: "Success manager and onboarding", cells: ENTERPRISE_ONLY },
    { label: "Agreed response times (SLA)", cells: ENTERPRISE_ONLY },
  ] },
  { title: "Integrations", rows: [
    { label: "Connect 4,000+ apps", cells: ALL },
    { label: "Shopify and Google Analytics", cells: ALL },
    { label: "Works in Claude and ChatGPT", cells: ALL },
    { label: "Custom integrations and API", cells: ENTERPRISE_ONLY },
  ] },
];

/** The page sets one word in the pixel font, so PricingSection.tsx writes the same words again. */
export const PRICING_H1 = "Grow your brand across search, social and ads.";

export const PRICING_FAQ = [
  { q: "Which plan should I start with?", a: "Starter covers social posts, content and SEO. Choose Pro if you also run paid ads or email. Choose Scale if you manage many brands or clients." },
  { q: "Do ads go live on their own?", a: "No. Ads go live only after you approve them, and you set the spend caps." },
  { q: "Can I add seats or brands later?", a: "Yes. An extra seat is $39 a month on Pro and Scale. An extra brand is $39 a month on Starter and Pro. Each one adds 200 AI credits a month." },
  { q: "How much do I save with annual billing?", a: "25% compared with paying monthly. A year of Starter is $351, Pro is $891 and Scale is $1,791, paid up front." },
  { q: "Can I change or cancel my plan?", a: "Yes. An upgrade starts right away. A downgrade starts when your current billing period ends. You can cancel anytime." },
];

// Only an explicit plan choice requests checkout after authentication.
export function checkoutLink(plan: Plan, period: BillingPeriod) {
  return `https://app.loraloop.com/signup?${new URLSearchParams({ plan: plan.id, tier: "0", period })}`;
}
