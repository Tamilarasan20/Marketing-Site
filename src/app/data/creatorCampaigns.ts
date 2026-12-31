/** The /creators page. The names and numbers in the examples are made up. */
import { guideSection } from './guides';

export const CREATORS = {
  path: '/creators',
  title: 'AI Creator Marketing: Find and Check Creators',
  description: 'Find Instagram, TikTok and YouTube creators who fit your brand, check that their followers are real, and see what each campaign brought.',
  h1Lead: 'Find creators.',
  h1Rest: 'Know who really follows them.',
  lead: 'Remy finds creators who fit your brand, checks their followers, writes the brief and tracks the results. You decide who to contact and what to pay.',
};

export const CREATOR_DEFINITION = {
  q: 'What is creator marketing?',
  a: 'Creator marketing means working with people who make content, so they show your product to their followers. It works best when those followers are real, live where you sell and care about your topic. A small creator with a loyal audience is often a better fit than a famous one.',
};

export const CREATOR_LINKS = [
  { href: '/organic-marketing', label: 'Organic marketing with Loraloop' },
  { href: '/market-intelligence', label: 'See what works in your market' },
  { href: '/ai-ads-manager', label: 'Sam, the AI ads manager' },
  { href: '/for-ecommerce', label: 'Loraloop for online stores' },
  { href: '/docs/creators', label: 'How to work with creators, step by step' },
  { href: '/blog/creator-ugc-partnerships-dtc-brands', label: 'How to pick and pay creators' },
  { href: '/pricing', label: 'Pricing' },
];

export const CREATOR_SHORTLIST = [
  { name: 'Home barista', note: 'Instagram, 42K followers', tone: '#7c3aed', real: 91, why: 'Strong engagement, and most followers are in the US.' },
  { name: 'Slow mornings', note: 'TikTok, 18K followers', tone: '#0f7f7c', real: 94, why: 'Small, but posts about coffee every week.' },
  { name: 'Big kitchen', note: 'Instagram, 310K followers', tone: '#b4541a', real: 58, why: 'Many followers look bought. I would skip this one.' },
];

export const CREATOR_STEPS = [
  {
    title: 'Find people who fit',
    body: 'Ask for creators on Instagram, TikTok or YouTube by topic, size and country. You can also ask for creators whose followers live where you sell.',
    rows: [['Topic', 'Coffee at home'], ['Followers', '5,000 to 100,000'], ['Audience', 'United States']],
  },
  {
    title: 'Check their audience',
    body: 'See how many followers look like real people, where they live, how old they are, and a fair price for a post.',
    rows: [['Real followers', '91%'], ['Top country', 'United States, 64%'], ['Fair price', '$300 to $450 a post']],
  },
  {
    title: 'Build the campaign',
    body: 'Remy keeps the shortlist with a reason for each pick, then drafts a one-page brief and a first message for you to send.',
    rows: [['Home barista', 'Agreed, $350'], ['Slow mornings', 'Contacted'], ['Kitchen tests', 'Shortlisted']],
  },
  {
    title: 'See what it brought',
    body: 'When creators post, Remy finds the posts and adds up the views, likes, comments and cost. Pin the results to your dashboard.',
    rows: [['Views', '86,400'], ['Agreed spend', '$650'], ['Cost per 1,000 views', '$7.52']],
  },
];

export const CREATOR_ASKS = [
  'Find 10 creators who fit our brand and tell me why.',
  'Plan a creator campaign for our best seller.',
  'Which creators brought us the most views?',
];

export const CREATOR_FAQ = [
  { q: 'Which platforms does it cover?', a: 'Instagram, TikTok and YouTube.' },
  { q: 'Does Loraloop contact or pay creators?', a: 'No. Remy drafts the brief and the messages. You contact creators, agree the price and pay them yourself.' },
  { q: 'How does it know which followers are real?', a: 'An audience check looks at who follows a creator and estimates how many are real people and how many look bought or automated. It is an estimate, so use it with your own judgement.' },
  { q: 'What does it cost?', a: 'Searches, audience checks and reading post results use the AI credits in your plan. An audience check costs more than a search, so it only runs when you ask for it.' },
  { q: 'Can it follow a campaign every week?', a: 'Yes. Turn on the weekly creator check and Remy compares each campaign with the week before. It is off until you turn it on.' },
];

export const CREATORS_META = {
  path: CREATORS.path,
  title: CREATORS.title,
  description: CREATORS.description,
  h1: `${CREATORS.h1Lead} ${CREATORS.h1Rest}`,
  summary: CREATORS.lead,
  product: true,
  faq: CREATOR_FAQ,
  sections: [
    { heading: CREATOR_DEFINITION.q, text: CREATOR_DEFINITION.a },
    guideSection(CREATORS.path),
    { heading: 'How a creator campaign works', items: CREATOR_STEPS.map((s) => `${s.title}. ${s.body}`), ordered: true },
    { heading: 'Things to ask', items: CREATOR_ASKS },
  ],
  links: CREATOR_LINKS,
};
