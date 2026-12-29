// ─── Types ────────────────────────────────────────────────────────────────────
export type BillingPeriod = "monthly" | "annual";

interface Tier {
  /** Monthly AI credits. */
  credits: number;
  /** USD: monthly = per month; annual = per year (25% off: 12 × monthly × 0.75). */
  prices: { monthly: number; annual: number };
}

/** Extra team seats on Pro and Scale: +200 credits a seat. */
interface SeatAddon {
  creditsPerSeat: number;
  max: number;
  prices: { monthly: number; annual: number };
}

export interface FeatureGroup {
  title: string;
  items: string[];
  /** Named agents shown as pills above the items (Enterprise). */
  chips?: { name: string; role: string }[];
}

export interface Plan {
  /** App plan key (Pro is GROWTH in the app). */
  id: "STARTER" | "GROWTH" | "SCALE";
  name: string;
  badge?: string;
  description: string;
  /** Seats · brands line under the price. */
  meta: string;
  highlighted?: boolean;
  seatAddon?: SeatAddon;
  tiers: Tier[];
  featuresIntro: string;
  /** The 4-5 lines a card shows; "See all features" opens `features`. */
  highlights: string[];
  features: FeatureGroup[];
}



const SEAT_ADDON: SeatAddon = { creditsPerSeat: 200, max: 10, prices: { monthly: 39, annual: 351 } };

// ─── Plan data — mirrors apps/web/src/features/billing/lib/plans.ts in Loraloop-Main-App ───
// Starter is social, content and SEO/GEO only; paid ads and email marketing start on Pro.
export const PLANS: Plan[] = [
  {
    id: "STARTER",
    name: "Starter",
    badge: "Essentials",
    description: "For founders, creators and local businesses.",
    meta: "1 seat · 3 brands",
    tiers: [
      { credits: 200, prices: { monthly: 39, annual: 351 } },
      { credits: 300, prices: { monthly: 59, annual: 531 } },
      { credits: 400, prices: { monthly: 79, annual: 711 } },
    ],
    featuresIntro: "Key features",
    highlights: ["SEO articles you approve", "19 channels, one calendar", "AI videos & TikTok slideshows", "Daily briefing from Lora", "Claude & ChatGPT (MCP)"],
    features: [
      { title: "SEO & GEO", items: ["SEO articles you approve", "Optimized for AI answers"] },
      { title: "Strategy & insights", items: ["Plan built on your data", "Learns from every result", "Daily briefing from Lora", "Performance dashboard"] },
      { title: "Social & content", items: ["19 channels, one calendar", "Brand knowledge base", "AI videos & TikTok slideshows", "Ad & post inspiration"] },
      { title: "Integrations", items: ["Claude & ChatGPT (MCP)", "Shopify & Google Analytics"] },
    ],
  },
  {
    id: "GROWTH",
    name: "Pro",
    description: "For DTC brands, growth leads and lean marketing teams.",
    meta: "2 seats · 5 brands",
    highlighted: true,
    seatAddon: SEAT_ADDON,
    tiers: [
      { credits: 700,  prices: { monthly: 99,  annual: 891 } },
      { credits: 900,  prices: { monthly: 129, annual: 1161 } },
      { credits: 1100, prices: { monthly: 159, annual: 1431 } },
    ],
    featuresIntro: "Everything in Starter",
    highlights: ["Google, Meta, TikTok, LinkedIn ads", "Mailchimp & Klaviyo", "Competitor ad tracking", "Product video ads", "Team seats & roles"],
    features: [
      { title: "Paid ads", items: ["Google, Meta, TikTok, LinkedIn", "Spend caps & tired-ad alerts", "Live only after you approve"] },
      { title: "Email marketing", items: ["Mailchimp & Klaviyo", "Campaigns in your brand voice"] },
      { title: "Advanced SEO", items: ["Technical site checks", "WordPress & Webflow"] },
      { title: "Market intelligence", items: ["Competitor ad tracking", "Daily ads report"] },
      { title: "Quality checks", items: ["Brand check on every ad", "Scheduled campaign reviews"] },
      { title: "Team", items: ["Team seats & roles", "Slack, Teams & Discord updates"] },
      { title: "Video studio", items: ["Product video ads", "AI presenter ads"] },
    ],
  },
  {
    id: "SCALE",
    name: "Scale",
    badge: "Multi-brand",
    description: "For agencies and teams running many brands.",
    meta: "5 seats · unlimited brands",
    seatAddon: SEAT_ADDON,
    tiers: [
      { credits: 2000, prices: { monthly: 199, annual: 1791 } },
      { credits: 3000, prices: { monthly: 299, annual: 2691 } },
      { credits: 4000, prices: { monthly: 399, annual: 3591 } },
    ],
    featuresIntro: "Everything in Pro",
    highlights: ["Unlimited brands", "A workspace per client", "Scheduled client reports", "Priority support"],
    features: [
      { title: "For agencies", items: ["Unlimited brands", "A workspace per client", "All-client ads view"] },
      { title: "Client reporting", items: ["Scheduled client reports", "Sent straight to clients"] },
      { title: "More room to grow", items: ["More credits, top-ups anytime"] },
      { title: "Support", items: ["Priority support"] },
    ],
  },
];

// Only an explicit plan choice requests checkout after authentication.
export function checkoutLink(plan: Plan, period: BillingPeriod) {
  return `https://app.loraloop.com/signup?${new URLSearchParams({ plan: plan.id, tier: "0", period })}`;
}
