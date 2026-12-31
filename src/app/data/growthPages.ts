/** The job pages: /aeo and /organic-marketing here, ads, SEO and email in jobPages.ts. The names and numbers in the examples are made up. */
import { guideSection } from './guides';
import { ADS_PAGE, EMAIL_PAGE, SEO_PAGE } from './jobPages';

/** An example of what the teammate hands over: a few figures, then one line for each finding. */
export interface ResultBoard {
  title: string;
  figures: { name: string; value: string }[];
  rows: { logo?: string; when?: string; what: string; note: string; status: string; done: boolean }[];
}

export interface GrowthPage {
  path: string;
  title: string;
  description: string;
  h1Lead: string;
  h1Rest: string;
  lead: string;
  /** Who does the work, shown above the headline. */
  who: { img: string; alt: string };
  location: string;
  /** The short answer to "What is …?", for people and for AI tools that quote it. */
  definition: { q: string; a: string };
  board?: ResultBoard;
  tools?: { name: string; logo: string }[];
  /** The teammate next to the other ways to get the job done. The teammate's column comes first. */
  compare?: { lead: string; rest: string; columns: string[]; rows: { label: string; cells: string[] }[] };
  stepsLead: string;
  stepsRest: string;
  steps: { title: string; body: string }[];
  asks: string[];
  faq: { q: string; a: string }[];
  links: { href: string; label: string }[];
  closing: { lead: string; rest: string };
}

const LOGOS = '/home-2/logos/';

/** The example check on /aeo: how many of five buyer questions each AI answered with the brand's name. */
export const AEO_EXAMPLE = {
  of: 5,
  ais: [
    { name: 'Claude', logo: `${LOGOS}claude.svg`, named: 4 },
    { name: 'ChatGPT', logo: `${LOGOS}chatgpt.webp`, named: 3 },
    { name: 'Grok', logo: `${LOGOS}grok.svg`, named: 1 },
    { name: 'Muse', logo: `${LOGOS}muse.webp`, named: 2 },
    { name: 'Gemini', logo: `${LOGOS}gemini.svg`, named: 2 },
  ],
  questions: [
    { q: 'What is the best cold brew kit for beginners?', named: true, note: 'Your brewing guide was one of the sources.' },
    { q: 'Which cold brew kit is easiest to clean?', named: false, note: 'Named instead: Brand A and Brand B.' },
    { q: 'How long should cold brew steep?', named: false, note: 'No page on your site answers this yet.' },
  ],
};

/** The example on /organic-marketing: one idea and what each teammate makes from it. */
export const ORGANIC_EXAMPLE = {
  idea: 'How long should cold brew steep?',
  pieces: [
    { who: 'Sophie', img: '/mascots/sophie.webp', logos: ['google.svg', 'chatgpt.webp'], what: 'An article that opens with a two-sentence answer' },
    { who: 'Mia', img: '/mascots/mia.webp', logos: ['instagram.svg', 'tiktok.svg'], what: 'A 20-second video script and a carousel' },
    { who: 'Buzz', img: '/mascots/buzz.webp', logos: ['linkedin.svg', 'x.svg'], what: 'Posts written for each network' },
    { who: 'Elliot', img: '/mascots/elliot.webp', logos: ['klaviyo.svg'], what: 'A newsletter with the recipe and one product link' },
    { who: 'Remy', img: '/mascots/remy.webp', logos: ['youtube.svg'], what: 'A brief for three home coffee creators' },
  ].map((piece) => ({ ...piece, logos: piece.logos.map((file) => LOGOS + file) })),
};

export const AEO_PAGE: GrowthPage = {
  path: '/aeo',
  title: 'AEO Tool: Track Your Brand in AI Answers',
  description: 'See if ChatGPT, Claude, Gemini, Grok and Muse name your brand when buyers ask. Find who they name instead, fix the gaps and check again every week.',
  h1Lead: 'Do AI answers name your brand?',
  h1Rest: 'See it, then fix it.',
  lead: 'Loraloop asks five AI tools the questions your buyers ask. You see who names you, who they name instead, and what to fix first.',
  who: { img: '/mascots/sophie.webp', alt: 'Sophie, the SEO and AI search strategist' },
  location: 'aeo',
  definition: {
    q: 'What is AEO?',
    a: 'AEO, or answer engine optimization, is the work of getting your brand named and your pages quoted when people ask AI tools like ChatGPT, Claude or Gemini a question. It builds on SEO: clear answers near the top of a page, facts that are easy to check, and mentions on sites that AI tools already read.',
  },
  stepsLead: 'One check,',
  stepsRest: 'from question to fix.',
  steps: [
    { title: 'Pick the questions', body: 'Choose up to eight questions people ask before they buy from a brand like yours. You can change them any time.' },
    { title: 'Ask five AI tools', body: 'Each question goes to Claude, ChatGPT, Grok, Muse and Gemini, with web search on. You see the credits before the check starts.' },
    { title: 'See who gets named', body: 'For each one, you see whether it named you, whether it used your site, which of your competitors came up and which sites it read.' },
    { title: 'Fix the gaps', body: 'Sophie drafts short answers, common questions and page changes for the ones you lost. Nothing is published until you approve it. Then check again next week.' },
  ],
  asks: [
    'Does ChatGPT recommend us? Who does it name instead?',
    'Which sites do AI answers use in our market?',
    'Rewrite this page so AI tools can quote it.',
  ],
  faq: [
    { q: 'How is AEO different from SEO?', a: 'SEO helps a page rank in a list of search results. AEO helps your brand get named inside the answer an AI tool writes. They share a base, because AI tools often search the web before they answer. Sophie works on both: rankings on Google, and pages that answer a question clearly enough to quote.' },
    { q: 'What about GEO?', a: 'GEO, or generative engine optimization, is another name for much the same work. Some people use GEO for every AI-written result and AEO for direct answers. In Loraloop it is one job: get named in AI answers.' },
    { q: 'Which AI tools does it check?', a: 'Claude, ChatGPT, Grok, Muse and Gemini. Each one gets the same questions with web search on, so you can compare them side by side.' },
    { q: 'Can you guarantee that ChatGPT will recommend us?', a: 'No, and nobody can. AI tools write a new answer each time, and it can change from one day to the next. Loraloop shows where you stand, which sites the answers come from and what to change. Then it checks again, so you can see what moved.' },
    { q: 'What does it cost?', a: 'SEO and AI answer checks are part of Pro, from $99 a month. A check uses AI credits from your plan, and you see how many before it starts.' },
    { q: 'How often does it check?', a: 'Whenever you ask, or once a week. The weekly check is off until you turn it on.' },
  ],
  links: [
    { href: '/ai-seo-geo-strategist', label: 'Sophie, the AI SEO agent' },
    { href: '/organic-marketing', label: 'Organic marketing with Loraloop' },
    { href: '/docs/ai-answers', label: 'How to check AI answers, step by step' },
    { href: '/blog/how-to-measure-geo-ai-citations-referral-traffic', label: 'How to measure AI citations and traffic' },
    { href: '/blog/how-to-get-brand-mentioned-chatgpt-perplexity-gemini', label: 'How to get your brand mentioned by AI tools' },
    { href: '/blog/geo-vs-seo-2026', label: 'GEO and SEO compared' },
    { href: '/blog/best-aeo-tools-online-stores', label: 'AEO tools compared' },
    { href: '/compare/loraloop-vs-peec-ai', label: 'Loraloop vs Peec AI' },
    { href: '/pricing', label: 'Pricing' },
  ],
  closing: { lead: 'Find out', rest: 'what AI says about you.' },
};

export const ORGANIC_PAGE: GrowthPage = {
  path: '/organic-marketing',
  title: 'AI Organic Marketing: SEO, Social and Email',
  description: 'Turn one idea into an article, social posts, a newsletter and a creator brief. Loraloop drafts each piece, you approve it, and you see what worked.',
  h1Lead: 'Get customers',
  h1Rest: 'without buying more ads.',
  lead: 'Loraloop turns one good idea into an article, posts, a newsletter and a creator brief. You approve each piece before it goes out.',
  who: { img: '/mascots/buzz.webp', alt: 'Buzz, the social media manager' },
  location: 'organic',
  definition: {
    q: 'What is organic marketing?',
    a: 'Organic marketing brings people to you without paying for each click. It covers search, AI answers, social posts, email and creators. It takes longer than ads, but a good article can keep bringing visitors long after you publish it. Many brands use both: ads for speed, and organic work for lower costs over time.',
  },
  stepsLead: 'One idea,',
  stepsRest: 'everywhere your buyers look.',
  steps: [
    { title: 'Find what people ask', body: 'The team reads search data, competitor posts, reviews and forum threads to find questions worth answering.' },
    { title: 'Write the best answer', body: 'Sophie drafts the article. It opens with a short, clear answer, so people get it at once and AI tools can quote it.' },
    { title: 'Share it on every channel', body: 'Mia and Buzz turn it into posts for each network. Elliot makes the newsletter, and Remy writes the creator brief.' },
    { title: 'Repeat what works', body: 'Nora compares the results and tells you what to do again, what to change and what to stop.' },
  ],
  asks: [
    'Find a question we should answer, then draft everything.',
    'Turn our best article into a week of posts.',
    'Which posts brought people to our site this month?',
  ],
  faq: [
    { q: 'How long does organic marketing take?', a: 'Usually weeks to months. A post can bring visits the same day, while a new article often needs time before it ranks. Nobody can promise you a place on Google. What helps is answering real questions well, publishing steadily and doing more of what works.' },
    { q: 'Which channels does it cover?', a: 'Google and AI answers, 55+ social apps such as Instagram, TikTok, LinkedIn, X and YouTube, email through Klaviyo or Mailchimp, and creators on Instagram, TikTok and YouTube.' },
    { q: 'Will it post without asking me?', a: 'Not unless you choose that. By default every post, article and email waits for your yes.' },
    { q: 'Do I still need ads?', a: 'It depends on how fast you need results. Ads bring visitors today and stop when you stop paying. Organic work starts slowly and adds up. Loraloop can do both, so you can start with one and add the other later.' },
    { q: 'What does it cost?', a: 'Social posts and email start on Starter, $39 a month. Articles, SEO and AI answer checks start on Pro, $99 a month.' },
  ],
  links: [
    { href: '/aeo', label: 'Check your brand in AI answers' },
    { href: '/creators', label: 'Creator campaigns' },
    { href: '/ai-seo-geo-strategist', label: 'Sophie, the AI SEO agent' },
    { href: '/ai-email-marketer', label: 'Elliot, the AI email marketer' },
    { href: '/ai-ads-manager', label: 'Sam, the AI ads manager' },
    { href: '/solutions', label: 'Every job Loraloop does' },
    { href: '/blog/multi-channel-content-calendar-with-ai', label: 'Plan a content calendar for every channel' },
    { href: '/pricing', label: 'Pricing' },
  ],
  closing: { lead: 'Start with one idea.', rest: 'Share it everywhere.' },
};

export const GROWTH_META = [AEO_PAGE, ORGANIC_PAGE, ADS_PAGE, SEO_PAGE, EMAIL_PAGE].map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  h1: `${page.h1Lead} ${page.h1Rest}`,
  summary: page.lead,
  product: true,
  faq: page.faq,
  sections: [
    { heading: page.definition.q, text: page.definition.a },
    guideSection(page.path),
    { heading: `${page.stepsLead} ${page.stepsRest}`, items: page.steps.map((step) => `${step.title}. ${step.body}`), ordered: true },
    { heading: 'Things to ask', items: page.asks },
    ...(page.compare ? [{ heading: `${page.compare.lead} ${page.compare.rest}`, table: { columns: ['', ...page.compare.columns], rows: page.compare.rows.map((row) => [row.label, ...row.cells]) } }] : []),
    ...(page.tools ? [{ heading: 'Works with', text: page.tools.map((t) => t.name).join(', ') }] : []),
  ],
  links: page.links,
}));
