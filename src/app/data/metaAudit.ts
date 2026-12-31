/**
 * Meta ads audit landing page (/free-meta-ads-audit). One source for the React page and
 * prerender.mjs (via pageMeta.ts), so the crawler HTML and the rendered page say the same thing.
 *
 * The checks mirror the Meta dimensions of the app's account audit
 * (loraloop-main apps/api/src/platform/sam/findings/audit-dimensions.ts). Keep them in sync:
 * the page must never promise a check the audit does not run.
 *
 * The first audit is free and done by the team: a request (api/book-demo.ts, plan META_AUDIT_PLAN), view-only
 * access, then a report by email. Running it yourself in the app needs Pro or Scale.
 */

export const META_AUDIT_PATH = '/free-meta-ads-audit';

/** How a free audit request is told apart from a demo request. api/book-demo.ts checks for the same word. */
export const META_AUDIT_PLAN = 'free-meta-audit';

/** What to paste into Lora. The app does not take a request from a link, so the page offers it to copy. */
export const META_AUDIT_PROMPT = 'Run a full audit of my Meta ads account and rank the fixes by the money at stake each month.';

export const META_AUDIT_H1 = 'Free Meta ads audit: find the spend that is not working';

export const META_AUDIT_LEAD =
  'Send us your work email and our team checks your Meta ad account for wasted spend, broken tracking, worn-out creative and budget problems. You get a score, the money at stake each month and a ranked list of fixes.';

export const META_AUDIT_ANSWER =
  'A Meta ads audit is a check of your ad account for money that is not producing results: spend with no conversions, cost per conversion above your own baseline, broken or missing conversion tracking, low-value placements, hours and devices that do not convert, budgets split too thin, ads that have worn out and campaigns that stopped delivering. Loraloop runs these checks on your real account data and ranks each fix by the monthly spend at stake.';

export interface AuditCheck {
  title: string;
  body: string;
  group: 'Waste' | 'Tracking' | 'Budget' | 'Creative and delivery';
}

export const META_AUDIT_CHECKS: AuditCheck[] = [
  { group: 'Waste', title: 'Spend with zero conversions', body: 'Campaigns, ad sets and ads that spent money in the period and produced no conversions.' },
  { group: 'Waste', title: 'Cost per conversion vs your baseline', body: 'Where cost per conversion has climbed well above what your own account normally pays.' },
  { group: 'Waste', title: 'Low-value placements', body: 'Placements that take budget but rarely convert, so you can exclude them.' },
  { group: 'Waste', title: 'Hours that do not convert', body: 'Times of day where spend keeps running and conversions do not follow.' },
  { group: 'Waste', title: 'Device efficiency', body: 'Devices where your cost per conversion is far worse than the rest of the account.' },
  { group: 'Tracking', title: 'Conversion tracking is present', body: 'Whether your pixel and Conversions API are reporting the conversions your campaigns optimize for.' },
  { group: 'Tracking', title: 'Conversion tracking looks right', body: 'Sudden drops, spikes or gaps in reported conversions that point to a tracking problem rather than a performance one.' },
  { group: 'Budget', title: 'Budget caps and pacing', body: 'Winners held back by their budget, and campaigns spending faster or slower than planned.' },
  { group: 'Budget', title: 'Budgets split too thin', body: 'Many small budgets that each get too little data for Meta to optimize well.' },
  { group: 'Creative and delivery', title: 'Creative fatigue', body: 'Ads whose results are falling as the same people see them again and again.' },
  { group: 'Creative and delivery', title: 'Delivery stopped', body: 'Campaigns that were meant to run but stopped spending.' },
];

export const META_AUDIT_STEPS = [
  { title: 'Send your work email', body: 'Use the form on this page. You need no plan and no card.' },
  { title: 'Give us view-only access', body: 'We reply within one working day with the steps. View-only access lets us read your results, not change your ads, and you can remove it at any time.' },
  { title: 'Get your report', body: 'We run the checks on your account and email you the score and the fixes, biggest first.' },
];

export const META_AUDIT_OUTPUT = [
  { title: 'An account score', body: 'One score across the checks that could run, with a note on any check that had too little data.' },
  { title: 'Money at stake', body: 'A low and high estimate of the monthly spend you could recover, in USD.' },
  { title: 'Ranked fixes', body: 'Each finding with the evidence, the monthly amount at stake and the fix, biggest first.' },
  { title: 'Fixes you can use', body: 'Make them yourself in Ads Manager, or start Pro and Loraloop applies the ones it supports after you approve each one.' },
];

export const META_AUDIT_FAQ = [
  { q: 'What does the Meta ads audit cost?', a: 'Your first audit is free, for one Meta ad account. You need no plan and no card. To run audits yourself whenever you want, you need the Pro plan, from $99 a month, or Scale.' },
  { q: 'Will the audit change anything in my ad account?', a: 'No. We ask for view-only access, so we cannot change your ads, budgets or settings. You can remove the access at any time.' },
  { q: 'What do I need for the free audit?', a: 'A Meta ad account with some spend in the last 30 days, and permission to give us view-only access to it. Accounts with very little spend may get fewer scored checks, and the report says which ones.' },
  { q: 'How long does the audit take?', a: 'We reply to your request within one working day with the access steps. Larger accounts take longer to check than small ones, so we tell you when to expect the report once we have access.' },
  { q: 'Can agencies audit client accounts?', a: 'Yes. The first client account is free. With Pro or Scale you connect each client ad account and run the audit per account, so every client gets its own score and ranked fixes.' },
  { q: 'Does it work for Google Ads and TikTok too?', a: 'The free audit covers Meta ads. With Pro or Scale the same audit also covers Google Ads and TikTok ads, with extra checks for Google such as search-term waste and Quality Score.' },
];

export const META_AUDIT_TITLE = 'Free Meta Ads Audit: Find Wasted Spend';
export const META_AUDIT_DESCRIPTION =
  'Free Meta ads audit, no card needed: we check wasted spend, tracking, placements, budgets and creative fatigue, and send fixes ranked by money at stake.';
