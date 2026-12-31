import type { PageMeta } from './pageMeta';

/**
 * /enterprise. The React page and pageMeta.ts (search data and the plain text crawlers read) use the
 * texts here. English only. The rules describe what the app does today: agents act on their own and
 * ask first for AI-made creative and for anything that adds ad spend.
 */
export const ENTERPRISE = {
  h1Lead: 'One AI marketing team',
  h1Rest: 'for every brand you run.',
  answer: 'Loraloop runs AI answers, SEO, ads, social and email for each of your brands. You set the spend limits, the brand rules and who may approve.',
};

/** The board at the top of the page. Example data. */
export const BRANDS: { name: string; region: string; spent: number; limit: number; waiting: string[]; done: string[] }[] = [
  {
    name: 'Northtrail', region: 'United States', spent: 31200, limit: 45000,
    waiting: ['New ad video for winter boots', 'Raise the search budget by $200 a day'],
    done: ['Paused two ads that lost money', 'Scheduled 9 posts for next week'],
  },
  {
    name: 'Coldfoot', region: 'United Kingdom', spent: 12800, limit: 20000,
    waiting: ['Three new ad pictures'],
    done: ['Lowered a bid that cost too much', 'Refreshed the size guide page'],
  },
  {
    name: 'Peak & Pine', region: 'Germany', spent: 18900, limit: 19000,
    waiting: ['Turn the spring campaign back on'],
    done: ['Kept spend under the limit', 'Sent the weekly report to Slack'],
  },
];

export type SceneId = 'brief' | 'ads' | 'plan' | 'social' | 'search' | 'rivals';
/** The words beside each moving picture (EnterpriseScenes.tsx). */
export const SCENES: { id: SceneId; title: string; text: string }[] = [
  { id: 'brief', title: 'Start the day with one short list.', text: 'Each brand gets a morning brief: what changed, what Loraloop did and what needs a person.' },
  { id: 'ads', title: 'Wasted ad spend stops early.', text: 'Loraloop checks Meta, Google and TikTok ads every day. It pauses and lowers on its own, and asks before it spends more.' },
  { id: 'plan', title: 'One plan, built from your numbers.', text: 'It reads your accounts, splits the budget and ranks what to do first, from ads to email.' },
  { id: 'social', title: 'A week of posts, in each brand’s voice.', text: 'Connect 55+ social apps. Posts are planned, written and scheduled in one calendar. New AI pictures wait for your OK.' },
  { id: 'search', title: 'Found on Google and in AI answers.', text: 'It finds what buyers ask, writes the page and tracks which brands AI apps name. That is AEO, SEO and GEO in one job.' },
  { id: 'rivals', title: 'See what competitors launch, that same week.', text: 'New products, offers and ads from the brands you track, with an answer drafted for you.' },
];

export const RULES: { title: string; items: string[] }[] = [
  { title: 'It does on its own', items: ['Checks every account each day', 'Pauses an ad that loses money', 'Lowers a budget', 'Writes and schedules posts'] },
  { title: 'It asks you first', items: ['AI-made pictures, video and ad creative', 'A higher budget or any bid change', 'A new keyword or a boosted post', 'Turning a paused campaign back on'] },
  { title: 'It can never', items: ['Spend past your limit', 'Do something on your never-do list', 'Approve its own request', 'Change its own limits'] },
];

export const ROLES = ['Owner', 'Admin', 'Member', 'Viewer'] as const;
/** [what, how many roles from the left can do it] */
export const RIGHTS: [string, number][] = [
  ['See plans, content and results', 4],
  ['Create and edit content', 3],
  ['Connect ad and social accounts', 2],
  ['Change brand rules and approvals', 2],
  ['Invite people and set roles', 2],
  ['Manage billing and delete a workspace', 1],
];

export const SECURITY: { title: string; text: string; to: string; link: string }[] = [
  { title: 'Every change is on record', text: 'The log shows who asked, which tool was used, what changed and the result.', to: '/docs/mcp#data', link: 'What is logged' },
  { title: 'Brands stay apart', text: 'Each brand has its own workspace. People and connected apps reach only the ones they were invited to.', to: '/docs/mcp#authentication', link: 'How access works' },
  { title: 'No shared passwords', text: 'Your team connects accounts and AI apps with OAuth sign-in. Remove a connection and its access ends at once.', to: '/docs/mcp#authentication', link: 'How sign-in works' },
  { title: 'Your data leaves when you do', text: 'Deleted data is gone within 30 days, and from backups within 90. Data is hosted in Asia-Pacific.', to: '/data-deletion', link: 'How deletion works' },
];

export const ROLLOUT: { title: string; text: string }[] = [
  { title: 'See it on your brands', text: 'We show Loraloop with your own website and channels, not a sample store.' },
  { title: 'Start with one brand', text: 'Connect its accounts, set the spend limit and rules, and choose who approves.' },
  { title: 'Check the work', text: 'Your team reviews what Loraloop did and asked for, and tightens the rules where needed.' },
  { title: 'Add the next brands', text: 'Each gets its own workspace, voice, limits and people.' },
];

/** The Enterprise plan on /pricing. */
export const INCLUDED = [
  'Unlimited brands and seats', 'Custom AI credits', 'Approval rules per brand', 'Brand voice tuned to you',
  'Custom integrations and API', 'Agents in your Slack or Teams', 'Hands-on onboarding', 'Your own success manager', 'Response-time SLA',
];

export const ENTERPRISE_FAQ: { q: string; a: string }[] = [
  { q: 'What is an enterprise AI marketing platform?', a: 'Software that runs marketing work for many brands or teams, with roles, spend limits and a record of every change. Loraloop does this for AEO, SEO, GEO, ads, social and email.' },
  { q: 'Can it spend money without approval?', a: 'It cannot add ad spend without approval. A higher budget, any bid change, a new keyword, a boosted post and a paused campaign going live again all wait for a person. It may pause ads or lower spend on its own.' },
  { q: 'What if something goes wrong?', a: 'An emergency stop holds all agents in a workspace. The log shows every change with who asked for it, so your team can see what to reverse.' },
  { q: 'Do we keep our own ad accounts?', a: 'Yes. Loraloop works inside your Meta, Google, TikTok and Klaviyo accounts. The accounts, history and billing stay yours.' },
  { q: 'Can our team use it from Claude or ChatGPT?', a: 'Yes. Each person signs in with their own Loraloop account and reaches only the brands they are allowed to open.' },
  { q: 'How does Enterprise pricing work?', a: 'The price is custom and billed annually. It depends on your brands and how much AI work you need. Book a demo and we will send you a quote.' },
];

export const ENTERPRISE_META: PageMeta = {
  path: '/enterprise',
  title: 'Enterprise AI Marketing Platform',
  description: 'Loraloop runs AI answers, SEO, ads, social and email for every brand you own, with spend limits, roles, approvals and a full log. Book a demo.',
  h1: `${ENTERPRISE.h1Lead} ${ENTERPRISE.h1Rest}`,
  summary: ENTERPRISE.answer,
  faq: ENTERPRISE_FAQ,
  sections: [
    { heading: 'What Loraloop takes over', items: SCENES.map((x) => `${x.title} ${x.text}`) },
    ...RULES.map((r) => ({ heading: r.title, items: r.items })),
    { heading: 'Who can do what', items: RIGHTS.map(([what, n]) => `${what}: ${ROLES.slice(0, n).join(', ')}`) },
    { heading: 'Security and data', items: SECURITY.map((s) => `${s.title}. ${s.text}`) },
    { heading: 'How a rollout goes', ordered: true, items: ROLLOUT.map((s) => `${s.title}. ${s.text}`) },
    { heading: 'In the Enterprise plan', items: INCLUDED },
  ],
  links: [
    { href: '/pricing', label: 'Pricing' },
    { href: '/for-agencies', label: 'Loraloop for agencies' },
    { href: '/integrations', label: 'All integrations' },
    { href: '/docs/mcp', label: 'MCP connector documentation' },
  ],
};
