/** Matches the estimates in apps/web/src/features/billing/lib/creditCosts.ts.
 * The app meters chat usage separately. Video examples use eight-second clips.
 */
export interface CreditAction {
  label: string;
  creditsEach: number;
  creditsMax?: number;
  note?: boolean;
}

export const actionCosts = {
  post: { label: "Social post", creditsEach: 1 },
  image: { label: "Image generation (standard)", creditsEach: 1 },
  creative: { label: "Ad creative", creditsEach: 1 },
  article: { label: "Blog article", creditsEach: 2 },
  seo: { label: "SEO/GEO article", creditsEach: 2 },
  ad: { label: "Generated ad (creative, copy and campaign draft)", creditsEach: 2 },
  email: { label: "Email campaign", creditsEach: 3 },
  slides: { label: "TikTok slideshow", creditsEach: 3 },
  fast: { label: "Fast video (8s)", creditsEach: 12 },
  happyWan: { label: "HappyWan video (8s)", creditsEach: 14 },
  premium: { label: "Premium video (8s)", creditsEach: 32 },
} satisfies Record<string, CreditAction>;

export const CREDIT_ACTIONS: CreditAction[] = Object.values(actionCosts);
export const CREDIT_ROWS = CREDIT_ACTIONS.map(({ label, creditsEach }) => ({ label, cost: String(creditsEach) }));
export const CREDIT_FOOTNOTES = [
  "Chat and task costs vary by usage. Video costs depend on quality and length.",
];

/**
 * One tangible output per Loraloop capability (Ads, Social posts, SEO/GEO,
 * Email marketing) — single-capability maximums; credits are shared.
 */
export interface CreditYield {
  capability: string;
  label: string;
  cost: number;
  icon: string;
  /** Not on sale yet — rendered as "Coming soon" instead of a count. */
  comingSoon?: boolean;
}

export const CREDIT_YIELDS: CreditYield[] = [
  { capability: "Ads", label: "Generated ads", cost: actionCosts.ad.creditsEach, icon: "📣" },
  // A social post (1) with its generated image (1).
  { capability: "Social posts", label: "Social posts with image", cost: actionCosts.post.creditsEach + actionCosts.image.creditsEach, icon: "📝" },
  { capability: "SEO / GEO", label: "SEO/GEO articles", cost: actionCosts.seo.creditsEach, icon: "🔎" },
  { capability: "Email marketing", label: "Email campaigns", cost: actionCosts.email.creditsEach, icon: "📧" },
];

export function creditsToUnits(credits: number, cost: number): number {
  if (cost <= 0) return 0;
  return Math.floor(credits / cost);
}
