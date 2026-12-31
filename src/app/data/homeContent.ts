/**
 * Home page copy that both the React page and prerender.mjs read, so the HTML crawlers and
 * AI answer engines see matches what visitors see (FAQ, definition, guardrails, stack).
 */

export const HOME_H1 = 'Your AI marketing team runs AEO, SEO, social, ads and email every day. You approve every move.';

export const HOME_LEAD =
  'Connect Shopify, Klaviyo, Meta and Google Ads. Lora plans the week, drafts the ads, posts, articles, emails and creator briefs and proposes budget changes, then waits for your OK.';

/** The business tools buyers check for first, shown right under the hero. */
export const HOME_STACK = ['Shopify', 'Klaviyo', 'Meta Ads', 'Google Ads', 'Google Analytics', 'Search Console', 'WordPress', 'Instagram', 'LinkedIn', 'TikTok', 'YouTube'];

/** Controls backed by the app's execution policy (autonomy ladder, approval origin, caps, undo). */
export const HOME_GUARDRAILS: { title: string; body: string }[] = [
  {
    title: 'You approve what adds spend',
    body: 'New ads, higher budgets and bid changes wait for your yes. Loraloop can lower a budget or pause a losing ad on its own, then tells you.',
  },
  {
    title: 'Approvals where you work',
    body: 'Approve, edit or reject in the app, your inbox or Slack. The AI can ask for approval but can never grant it.',
  },
  {
    title: 'Spend caps and a kill switch',
    body: 'Budget limits are checked again at the moment a change runs, and one switch stops every automatic action.',
  },
  {
    title: 'Every change logged, with undo',
    body: 'Each change records the before-state and the reason, so you can see what happened and reverse it.',
  },
  {
    title: 'Quiet hours',
    body: 'No automatic changes run outside the hours you allow.',
  },
  {
    title: 'One workspace per brand or client',
    body: 'Separate connections, brand knowledge and team access for every brand, which is how agencies run many clients.',
  },
  {
    title: 'Brand rules on every asset',
    body: 'Your voice, products, offers and claims to avoid live in one knowledge base that every agent follows.',
  },
  {
    title: 'A daily briefing, not ten dashboards',
    body: 'Each morning Lora reports what shipped, what needs your OK and how ads, email and SEO performed.',
  },
];

export const HOME_DEFINITION = {
  question: 'What is an AI marketing team?',
  answer:
    'An AI marketing team is a group of AI agents that each own a marketing job and work from one shared brand knowledge base. Instead of a tool that writes a single draft, it plans the work, produces it, launches it after approval and reports the results.',
  roles: [
    'Lora, marketing lead: plans the week, coordinates the team and sends the daily briefing.',
    "Sam, ads manager: builds and tests Meta and Google ad creative, watches competitors' ads and proposes budget changes.",
    'Sophie, SEO and GEO strategist: picks keywords from real search volume and ranking data and writes articles that rank on Google and get cited by AI search. Checks which AI tools name your brand.',
    'Elliot, email marketer: writes Klaviyo and Mailchimp campaigns and flows.',
    'Remy, creator marketing manager: finds creators, checks their followers and writes the brief. You contact and pay creators yourself.',
    'Buzz, Mia, Leo and Nora: social posts, video ideas, design and reports.',
  ],
  data:
    'Every decision starts from real data: your own Shopify, ad, email and analytics accounts, plus live market data on keyword volume and difficulty, Google rankings, AI Overview citations, backlinks, competitor ads, public social posts, reviews and company signals.',
  contrast:
    'Compared with an agency, it works every day and costs a fraction of a retainer. Compared with AI writing tools, it handles the whole job from plan to report, not only the first draft.',
};

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: 'Who is Loraloop built for?',
    a: 'Anyone who does marketing or sales, from one person to a large team. Creators, freelancers, founders, marketers, media buyers and sales teams use it, and so do eCommerce, DTC and CPG brands, SaaS startups, agencies and local businesses. There is no minimum size.',
  },
  {
    q: 'Does Loraloop replace our agency?',
    a: 'For content production, paid media management and reporting, yes. Loraloop does the work an agency retainer usually covers: posts, articles and emails every week, Meta and Google campaign management, competitor monitoring and reporting. Your team keeps the strategy and approves what goes live, and you can keep a specialist for brand work.',
  },
  {
    q: 'Will it publish or spend money without us knowing?',
    a: 'No. Every post, article, email and new ad lands in an approval queue first, and nothing that adds ad spend runs until someone on your team says yes. Loraloop can lower a budget or pause a losing ad on its own, and it tells you when it does.',
  },
  {
    q: 'Which tools does Loraloop connect to?',
    a: 'More than 4,000, including Shopify, Klaviyo, Mailchimp, Meta Ads, Google Ads, Google Analytics, Search Console, WordPress and Webflow, plus Instagram, Facebook, LinkedIn, X, TikTok and YouTube for social publishing. It also works inside Claude and ChatGPT.',
  },
  {
    q: 'Where does Loraloop get its data?',
    a: 'From two places. Your connected accounts (Shopify, Meta Ads, Google Ads, Klaviyo, Google Analytics and Search Console) show what is working for you. Live market data covers what is happening outside your accounts: keyword search volume and difficulty, Google rankings and AI Overview citations, backlinks and site authority, competitor ads, public social posts and trends, reviews, and company signals such as funding, hiring and tech stack.',
  },
  {
    q: 'How much does Loraloop cost?',
    a: 'Plans start at $39 a month for Starter, $99 for Pro and $199 for Scale, with 25% off annual billing. No contracts; cancel anytime.',
  },
];
