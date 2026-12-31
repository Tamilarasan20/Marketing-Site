import type { MascotName } from '../components/site/ui';
import type { PageMeta } from './pageMeta';
import { OWN_AI_SAFETY } from './ownAi';

type Stage = 'list' | 'open' | 'closed';

/** The New Year offer. The page and its text for AI apps follow the stage. The banner's words are in LaunchBanner.tsx. */
export const OFFER = {
  path: '/new-year',
  code: 'LORA2027',
  places: 100,
  /** list: people leave their email. open: the code works in the app. closed: every place is taken. */
  stage: 'list' as Stage,
};

/** The start of the plan a sign-up is saved with, in demo_requests. api/book-demo.ts has the same word. */
export const NEW_YEAR_PLAN = 'new-year-2027';

const pick = <T,>(words: Record<Stage, T>): T => words[OFFER.stage];

export const NEW_YEAR = {
  title: 'New Year Offer 2027: Free AI Marketing Plan',
  description: pick({
    list: 'Save your place for a free Loraloop plan. Use your own Claude, ChatGPT or other AI to plan posts and emails. The first 100 on the list go first.',
    open: 'The first 100 people get a free Loraloop plan. Connect your own Claude, ChatGPT or other AI, and plan posts and emails with 0 Loraloop credits.',
    closed: 'All 100 free places are taken. See which dates to market in January and February 2027, with a prompt for each, and use your own AI on a paid plan.',
  }),
  kicker: pick({ list: 'New Year offer 2027, sign-ups are open', open: 'New Year offer 2027', closed: 'New Year offer 2027' }),
  h1Lead: 'Your 2027 marketing team.',
  h1Rest: 'Free for the first 100.',
  lead: 'Bring the Claude, ChatGPT or other AI you already use. Loraloop turns it into a team that plans your posts, writes your emails and waits for your yes.',
  terms: pick({
    list: 'Not open yet. Free for 1 month once it opens.',
    open: 'Free for 1 month. Your AI plan’s own limits apply.',
    closed: 'All 100 places are taken. Paid plans start at $39 a month.',
  }),
  button: pick({ list: 'Save my place', open: 'Claim my free plan', closed: 'See all plans' }),
  ticket: pick({
    list: { title: 'Save your place', text: 'The first 100 on the list go first. Bring your own AI.' },
    open: { title: 'One free plan', text: 'For the first 100 people. Bring your own AI.' },
    closed: { title: 'All places are taken', text: 'Paid plans start at $39 a month.' },
  }),
  places: pick({
    list: 'The first 100 people on the list go first. If enough people join, we open the free plan and email you.',
    open: 'When they are taken, the offer closes. Every place comes with the full free month.',
    closed: 'They are all taken. You can still use your own AI on every paid plan.',
  }),
  closing: pick({
    list: 'Your team could start this month. Save one of the 100 places.',
    open: 'Your team is ready. Take one of the 100 places.',
    closed: 'All 100 places are taken. Paid plans start at $39 a month.',
  }),
};

export const SAVED = { title: 'You are on the list.', text: 'We will email you when the free plan opens.' };

export const CLAIM_STEPS = pick({
  list: ['Leave your email.', 'We email you when it opens.', 'Connect your own AI and start.'],
  open: ['Copy the code.', 'Create your account and enter it.', 'Sign in to your own AI and ask for your first job.'],
  closed: [],
});

export const TEAM_WORK: { who: MascotName; name: string; job: string; note: string; tag: string }[] = [
  { who: 'lora', name: 'Lora', job: 'Splits the week between the team', note: 'One plan, from your brand and your shop', tag: 'Done' },
  { who: 'buzz', name: 'Buzz', job: 'Writes five posts for Instagram and LinkedIn', note: 'On one calendar, with your own photos', tag: 'Needs your OK' },
  { who: 'elliot', name: 'Elliot', job: 'Drafts a welcome email for new customers', note: 'Goes out through your Mailchimp or Klaviyo', tag: 'Needs your OK' },
];

export interface SellingDate {
  id: string;
  tab: string;
  day: string;
  title: string;
  body: string;
  who: MascotName;
  ask: string;
  plan: { when: string; what: string; kind: string }[];
}

export const DATES: SellingDate[] = [
  {
    id: 'fresh-start', tab: 'Fresh start', day: 'January 1 to 10', who: 'lora',
    title: 'Sell the fresh start.',
    body: 'People begin the year with plans. Show how your product helps with one of them.',
    ask: 'Plan 5 posts and 1 email for the first ten days of January. The idea is a fresh start. Pick the products that fit it best and tell me why.',
    plan: [
      { when: 'Sat, Jan 2', what: 'One small habit your product makes easier', kind: 'Post' },
      { when: 'Tue, Jan 5', what: 'Your best sellers of 2026, in one carousel', kind: 'Post' },
      { when: 'Thu, Jan 7', what: 'Start 2027 with these three', kind: 'Email' },
    ],
  },
  {
    id: 'slow-january', tab: 'Slow January', day: 'Monday, January 18', who: 'buzz',
    title: 'Wake up a slow January.',
    body: 'Sales often dip after the holidays. It is a good time to talk to people who already bought from you.',
    ask: 'January is slow for us. Write a friendly email to customers who have not bought for 60 days, and 3 posts that show how people use what they already own.',
    plan: [
      { when: 'Mon, Jan 18', what: 'We miss you, and here is what is new', kind: 'Email' },
      { when: 'Wed, Jan 20', what: 'Three ways to use the one you already have', kind: 'Post' },
      { when: 'Fri, Jan 22', what: 'Ask: what should we make next?', kind: 'Post' },
    ],
  },
  {
    id: 'republic-day', tab: 'Republic Day', day: 'Tuesday, January 26, India', who: 'mia',
    title: 'Get ready for Republic Day.',
    body: 'Many shops in India run a sale around January 26. Start telling people a week before.',
    ask: 'We sell in India. Plan our Republic Day sale: 1 teaser post, 1 launch email, 1 last-day reminder. Keep the tone warm and respectful.',
    plan: [
      { when: 'Wed, Jan 20', what: 'A first look at the offer', kind: 'Post' },
      { when: 'Sat, Jan 23', what: 'The sale is open', kind: 'Email' },
      { when: 'Tue, Jan 26', what: 'Last day, ends tonight', kind: 'Post' },
    ],
  },
  {
    id: 'lunar-new-year', tab: 'Lunar New Year', day: 'Saturday, February 6', who: 'leo',
    title: 'Celebrate a second New Year.',
    body: 'Lunar New Year is a time for gifts and family. Plan early, because delivery can be slow that week.',
    ask: 'Plan a small Lunar New Year campaign for our gift products: 3 posts and 1 email. Say clearly when to order so it arrives in time.',
    plan: [
      { when: 'Mon, Jan 25', what: 'Gifts for the family table', kind: 'Post' },
      { when: 'Thu, Jan 28', what: 'Order by this date to get it in time', kind: 'Email' },
      { when: 'Sat, Feb 6', what: 'A simple thank-you to your customers', kind: 'Post' },
    ],
  },
  {
    id: 'valentines', tab: 'Valentine’s Day', day: 'Sunday, February 14', who: 'elliot',
    title: 'Be the easy Valentine’s gift.',
    body: 'Most people want help choosing. A short gift guide does more than a discount.',
    ask: 'Write a Valentine’s gift guide from our products, for partners, friends and yourself. Turn it into 1 email and 4 posts, with the last order date in each.',
    plan: [
      { when: 'Mon, Feb 1', what: 'The gift guide: for them, for friends, for you', kind: 'Email' },
      { when: 'Fri, Feb 5', what: 'Not sure? Start with this one', kind: 'Post' },
      { when: 'Tue, Feb 9', what: 'Last day to order for Sunday', kind: 'Post' },
    ],
  },
];

export const PLAN_TABLE = {
  lead: 'What is free.',
  rest: 'And what is not.',
  columns: ['New Year plan', 'Starter, from $39'],
  rows: [
    { label: 'How long', cells: ['1 month', 'Month by month, or a year'] },
    { label: 'AI for chat and writing', cells: ['Your own AI', 'Loraloop credits, or your own AI'] },
    { label: 'Loraloop credits', cells: ['0', 'From 200 a month'] },
    { label: 'Write and schedule posts', cells: ['Yes', 'Yes'] },
    { label: 'Emails through Mailchimp or Klaviyo', cells: ['Yes', 'Yes'] },
    { label: 'Pictures and videos', cells: ['Use your own files', 'Made for you, with credits'] },
    { label: 'Web research and competitor tracking', cells: ['No', 'Yes, with credits'] },
    { label: 'Weekly post plan', cells: ['Ask for it in a chat', 'Arrives every Friday'] },
    { label: 'Paid ads, SEO and AI answers', cells: ['On the Pro plan', 'On the Pro plan'] },
  ],
};

const WAITING = [
  { q: 'Can I use the free plan today?', a: 'Not yet. We are collecting sign-ups first. If enough people join, we open the free plan and email everyone on the list, starting with the first 100.' },
  { q: 'What does it cost to save a place?', a: 'Nothing. We only ask for your email and which AI you use. You do not need a card, and you can ignore the email if you change your mind.' },
  { q: 'Is the New Year plan really free?', a: 'Yes. When it opens, you pay Loraloop nothing for 1 month. The chat and writing run on your own AI account, so that company’s price and limits apply there.' },
];
const OPEN = [
  { q: 'Is the New Year plan really free?', a: 'Yes. The first 100 people who sign up with the code pay Loraloop nothing for 1 month. The chat and writing run on your own AI account, so that company’s price and limits apply there.' },
];

export const NEW_YEAR_FAQ = [
  ...(OFFER.stage === 'list' ? WAITING : OPEN),
  { q: 'What happens after the free month?', a: 'The free plan ends. To keep going, choose a paid plan. Starter is from $39 a month. If you do not want one, you can stop there.' },
  { q: 'Which AI can I use with it?', a: 'Sign in with a Claude, ChatGPT or Kimi subscription, or add an API key from Claude, ChatGPT, Gemini, Grok, Kimi, Muse, OpenRouter and others.' },
  { q: 'What can I do without Loraloop credits?', a: 'You can chat with your marketing team, plan a week, write posts and emails, and schedule them on one calendar. Pictures, videos, web research and automatic weekly plans use Loraloop credits, so they are not part of the free plan.' },
  { q: 'Can I run ads or check AI answers and SEO on the free plan?', a: 'No. The free plan has the Starter features. Paid ads, SEO and AI answers start on the Pro plan, from $99 a month.' },
  { q: 'Will anything be posted without me?', a: 'You choose. A draft can wait for your yes before it goes out, and you can change or stop it at any time.' },
  { q: 'What if all 100 places are gone?', a: 'Then the offer closes. You can still use your own AI on every paid Loraloop plan, from $39 a month.' },
];

export const NEW_YEAR_LINKS = [
  { href: '/bring-your-own-ai', label: 'How using your own AI works' },
  { href: '/organic-marketing', label: 'Plan and publish social posts' },
  { href: '/ai-email-marketer', label: 'Email with Elliot' },
  { href: '/pricing', label: 'All plans and prices' },
];

export const NEW_YEAR_META: PageMeta = {
  path: OFFER.path,
  title: NEW_YEAR.title,
  description: NEW_YEAR.description,
  image: { src: '/new-year-share.png', alt: 'Loraloop New Year offer: a free marketing plan for the first 100 people, with your own AI' },
  h1: `${NEW_YEAR.h1Lead} ${NEW_YEAR.h1Rest}`,
  summary: pick({
    list: `Loraloop is an AI marketing team. For New Year 2027 it is planning a free plan for the first ${OFFER.places} people: 1 month, with the Starter features, on your own Claude, ChatGPT or other AI and with 0 Loraloop credits. It is not open yet. You can save a place with your email.`,
    open: `Loraloop is an AI marketing team. For New Year 2027, the first ${OFFER.places} people who sign up with the code ${OFFER.code} get a free plan for 1 month. It has the Starter features and runs on your own Claude, ChatGPT or other AI, with 0 Loraloop credits.`,
    closed: NEW_YEAR.terms,
  }),
  faq: NEW_YEAR_FAQ,
  sections: [
    ...(CLAIM_STEPS.length ? [{ heading: 'How to get a place', ordered: true, items: CLAIM_STEPS }] : []),
    { heading: 'What is free and what is not', table: { columns: ['', ...PLAN_TABLE.columns], rows: PLAN_TABLE.rows.map((r) => [r.label, ...r.cells]) } },
    { heading: 'What to market in January and February 2027', items: DATES.map((d) => `${d.day}: ${d.title} ${d.body} Ask your team: “${d.ask}”`) },
    { heading: 'Your AI account stays yours', items: OWN_AI_SAFETY.map((x) => `${x.title} ${x.text}`) },
  ],
  links: NEW_YEAR_LINKS,
};
