/** The /solutions page: every job Loraloop does, and every kind of team it is set up for. The asks and results are made-up examples. */
import type { MascotName } from '../components/site/ui';
import { segments } from './segments';

export interface Solution {
  id: string;
  /** Short name under the character at the top of the page. */
  short: string;
  title: string;
  body: string;
  who: MascotName;
  /** The character's own colour, behind its card. */
  tone: string;
  ask: string;
  result: string;
  logos: string[];
  tags: string[];
  to: string;
  link: string;
  early?: boolean;
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'ai-answers', short: 'AI Search - AEO', title: 'Get named in AI answers', who: 'sophie', tone: '#9a6bda',
    body: 'Sophie asks five AI tools what your buyers ask. You see who gets named, then approve the fixes she drafts.',
    ask: 'Does ChatGPT recommend us?', result: '',
    logos: [], tags: ['Weekly checks', 'Competitors named', 'Page fixes'], to: '/aeo', link: 'See how AI answers work',
  },
  {
    id: 'seo', short: 'SEO', title: 'Get found on Google', who: 'sophie', tone: '#9a6bda',
    body: 'Sophie finds the searches you can win, writes the article and checks your site for problems every week.',
    ask: 'Which pages are close to page one?', result: '3 pages to improve, drafts ready',
    logos: ['google.svg', 'search-console.svg', 'wordpress.svg'], tags: ['Keywords', 'Articles', 'Site checks'], to: '/ai-seo-geo-strategist', link: 'See how SEO works',
  },
  {
    id: 'social', short: 'Social', title: 'Post on every channel', who: 'buzz', tone: '#e3c41f',
    body: 'Buzz turns one idea into posts written for each network, then schedules the ones you approve.',
    ask: 'Turn our launch into a week of posts.', result: '6 posts wait for your yes',
    logos: ['instagram.svg', 'tiktok.svg', 'linkedin.svg'], tags: ['Posts', 'Videos', 'One calendar'], to: '/organic-marketing', link: 'See how social works',
  },
  {
    id: 'ads', short: 'Ads', title: 'Stop wasting ad money', who: 'sam', tone: '#4197de',
    body: 'Sam checks your ad accounts every day, finds spend that brings no sales and drafts fresh ads.',
    ask: 'Where are we wasting ad money?', result: '2 tired ads, 1 budget change',
    logos: ['meta-ads.svg', 'google-ads.svg', 'tiktok-ads.svg'], tags: ['Daily checks', 'New ads', 'Spend limits'], to: '/ai-ads-manager', link: 'See how ads work',
  },
  {
    id: 'creators', short: 'Creators', title: 'Find creators who fit', who: 'remy', tone: '#ee8a1c',
    body: 'Remy finds creators in your niche, estimates how many followers are real and writes the brief.',
    ask: 'Find coffee creators for our new kit.', result: '3 creators, followers checked',
    logos: ['instagram.svg', 'tiktok.svg', 'youtube.svg'], tags: ['Shortlist', 'Follower check', 'Brief'], to: '/creators', link: 'See how creators work',
  },
  {
    id: 'email', short: 'Email', title: 'Bring customers back', who: 'elliot', tone: '#ec7eab',
    body: 'Elliot writes welcome, win-back and left cart emails in your voice. They send after you approve.',
    ask: 'Win back people who left a cart.', result: '3 emails wait for your yes',
    logos: ['klaviyo.svg', 'mailchimp.svg', 'shopify.svg'], tags: ['Left carts', 'Newsletters', 'Win-back'], to: '/ai-email-marketer', link: 'See how email works',
  },
  {
    id: 'research', short: 'Research', title: 'Know your market', who: 'nora', tone: '#a7a3cf',
    body: 'Nora looks up competitor ads, reviews, search and social trends, and brings back a clear answer.',
    ask: 'What are our competitors advertising?', result: '4 new ads, 1 idea worth testing',
    logos: ['facebook.svg', 'reddit.svg', 'trustpilot.svg'], tags: ['Competitor ads', 'Reviews', 'Trends'], to: '/market-intelligence', link: 'See how research works',
  },
  {
    id: 'landing-pages', short: 'Pages', title: 'Build a landing page', who: 'leo', tone: '#3ac4af', early: true,
    body: 'Describe the page you need. You get a private preview and ask for changes until it is right.',
    ask: 'Build a page for our cold brew kit.', result: 'Private preview ready',
    logos: [], tags: ['Your brand', 'Private preview', 'Changes in chat'], to: '/contact', link: 'Ask for early access',
  },
];

export const SOLUTIONS_PAGE = {
  path: '/solutions',
  title: 'AI Marketing Solutions by Job and Team',
  description: 'Pick the marketing job you want done: AI answers, SEO, social, ads, creators or email. An AI teammate does the work and you approve it first.',
  h1Lead: 'Pick a marketing job.',
  h1Rest: 'Hand it to an AI teammate.',
  lead: 'Start with the one that takes most of your time. Your AI teammate does the work, and nothing goes live until you say yes.',
  jobs: { lead: 'What do you need done?', rest: 'Start with one job. Add more later.' },
  teams: { lead: 'Or start with', rest: 'your kind of team.' },
  faq: [
    { q: 'What are AI marketing solutions?', a: 'They are tools where AI agents do marketing work, such as checking AI answers, improving SEO, writing posts, managing ads, finding creators and sending emails. In Loraloop, each job belongs to one AI teammate. They all work from the same brand knowledge, and you approve the work before it goes live.' },
    { q: 'Which job should I start with?', a: 'Start where you lose the most time or money. If buyers ask ChatGPT or Google about products like yours, start with AI answers and SEO. If you already pay for ads, start with the ad check. If you post by hand every day, start with social.' },
    { q: 'Which plan do I need?', a: 'Starter, from $39 a month, covers social posts, email and market research. Pro, from $99 a month, adds paid ads, SEO and AI answers. Each plan comes with AI credits every month.' },
    { q: 'Do I have to change the tools I use?', a: 'No. Loraloop connects to 4,000+ apps, including Shopify, Klaviyo, Meta Ads, Google Ads and WordPress. You can use it in its own app or inside Claude and ChatGPT.' },
    { q: 'Will anything go live without asking me?', a: 'Not unless you choose that. Posts, emails, articles, new ads and anything that adds ad spend wait for your yes. By default Sam may pause an ad that loses money or lower a budget, and tells you afterwards.' },
  ],
  closing: { lead: 'One job today.', rest: 'A whole team when you need it.' },
};

export const SOLUTIONS_META = {
  path: SOLUTIONS_PAGE.path,
  title: SOLUTIONS_PAGE.title,
  description: SOLUTIONS_PAGE.description,
  h1: `${SOLUTIONS_PAGE.h1Lead} ${SOLUTIONS_PAGE.h1Rest}`,
  summary: SOLUTIONS_PAGE.lead,
  product: true,
  faq: SOLUTIONS_PAGE.faq,
  sections: [
    { heading: SOLUTIONS_PAGE.jobs.lead, items: SOLUTIONS.map((s) => `${s.title}${s.early ? ' (early access)' : ''}. ${s.body}`) },
    { heading: `${SOLUTIONS_PAGE.teams.lead} ${SOLUTIONS_PAGE.teams.rest}`, items: segments.map((s) => `${s.menuLabel}: ${s.menuNote}`) },
  ],
  links: [
    ...SOLUTIONS.filter((s) => !s.early).map((s) => ({ href: s.to, label: s.title })),
    ...segments.map((s) => ({ href: s.slug, label: `Loraloop for ${s.menuLabel}` })),
    { href: '/pricing', label: 'Pricing' },
  ],
};
