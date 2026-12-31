/** One practical table for each job page and team page. Facts about Google, Gmail and the FTC link to their source. */
export interface Guide {
  lead: string;
  rest: string;
  /** Header of the first column. */
  first: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
  source?: { text: string; label: string; href: string };
}

const row = (label: string, ...cells: string[]) => ({ label, cells });

const NO_GUARANTEE = {
  text: 'Google says that no one can guarantee first place in its results.',
  label: 'Google: Do you need an SEO?',
  href: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
};
const NEGATIVE_KEYWORDS = {
  text: 'Google Ads lets you block search terms that do not matter to your customers. They are called negative keywords.',
  label: 'Google Ads: About negative keywords',
  href: 'https://support.google.com/google-ads/answer/2453972',
};
const PEOPLE_FIRST = {
  text: 'Google recommends content made for people first, not content made only to rank.',
  label: 'Google: Helpful, people-first content',
  href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
};
const AI_SEARCH = {
  text: 'Google says you need no special files or code to appear in its AI results.',
  label: 'Google: Optimizing for AI search',
  href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
};

export const GUIDES: Record<string, Guide> = {
  '/aeo': {
    lead: 'Why AI leaves a brand out,', rest: 'and what to do about it.',
    first: 'What you see', columns: ['What it often means', 'What to do'],
    rows: [
      row('AI names your competitors, not you', 'They are on the sites the AI read.', 'Get listed or reviewed on those sites.'),
      row('AI uses your site but does not name you', 'The page answers without saying who you are.', 'Put your brand and product next to the answer.'),
      row('AI gets your price or facts wrong', 'The facts are old or hard to find.', 'Keep price, size and place in plain text on one page.'),
      row('Nobody names you for a question', 'No page of yours answers it.', 'Write one page with the answer in the first lines.'),
    ],
    source: AI_SEARCH,
  },
  '/ai-seo-geo-strategist': {
    lead: 'Which page should you fix first?', rest: 'Start with the easy wins.',
    first: 'What you see', columns: ['What it often means', 'What to do'],
    rows: [
      row('You are at place 5 to 15 for a good search', 'Google finds the page useful, but not the best one.', 'Answer the question sooner and add what is missing.'),
      row('Many people see you, few click', 'The title does not say what they get.', 'Rewrite the title and the description.'),
      row('Visitors fall month after month', 'The page is old, or others answer better.', 'Update the facts, examples and dates.'),
      row('Two of your pages show for one search', 'Google cannot tell which one to show.', 'Join them, or give each its own question.'),
      row('None of your pages show', 'You have not answered this question yet.', 'Write one clear page about it.'),
    ],
    source: NO_GUARANTEE,
  },
  '/organic-marketing': {
    lead: 'Which channel fits', rest: 'your goal?',
    first: 'If you want to', columns: ['Start with', 'When you often see results'],
    rows: [
      row('Be found when people search', 'Articles and clear product pages', 'After weeks or months'),
      row('Be named by AI apps', 'Short answers, clear facts and mentions on other sites', 'It varies, so check every week'),
      row('Be seen by new people', 'Short videos and social posts', 'The same day or week'),
      row('Sell to people who know you', 'Email', 'The same day'),
      row('Be recommended by someone they trust', 'Creators', 'When the creator posts'),
    ],
    source: PEOPLE_FIRST,
  },
  '/ai-ads-manager': {
    lead: 'Is this ad wasting money?', rest: 'Five signs to look for.',
    first: 'What you see', columns: ['What it often means', 'What to do'],
    rows: [
      row('People see the ad often, and clicks fall', 'They are tired of it.', 'Show a new picture, video or first line.'),
      row('Many clicks, few orders', 'The page or the price does not match the ad.', 'Fix the page before you spend more.'),
      row('A search word costs money and sells nothing', 'The wrong people search for it.', 'Block it as a negative keyword.'),
      row('The budget runs out before the evening', 'The ad stops while people still buy.', 'Raise it if orders are cheap enough, or reach fewer people.'),
      row('Two campaigns reach the same people', 'They compete with each other.', 'Join them into one.'),
    ],
    source: NEGATIVE_KEYWORDS,
  },
  '/creators': {
    lead: 'Before you pay a creator,', rest: 'check five things.',
    first: 'What to check', columns: ['Good sign', 'Warning sign'],
    rows: [
      row('Followers', 'Most look like real people.', 'A sudden jump, or many empty accounts.'),
      row('Where they live', 'In places you can deliver to.', 'Mostly in countries you do not sell to.'),
      row('Comments', 'People ask real questions.', 'Only emojis, or the same few words.'),
      row('Paid posts', 'A few, for products that fit.', 'A new brand every day.'),
      row('Price', 'It fits the views their posts usually get.', 'It is based only on the number of followers.'),
    ],
    source: {
      text: 'In the US, creators must say clearly when a brand pays them or sends them free products.',
      label: 'FTC: Endorsement guides',
      href: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking',
    },
  },
  '/ai-email-marketer': {
    lead: 'Which email to send,', rest: 'and when.',
    first: 'Email', columns: ['When it goes out', 'What to write'],
    rows: [
      row('Welcome', 'Right after someone joins', 'Who you are, your best seller and one clear button'),
      row('Left cart', 'The same day, then again a few days later', 'What they left, answers to common questions and a link back'),
      row('After an order', 'Around the day it arrives', 'How to use it and who to ask for help'),
      row('Win-back', 'After a long time without an order', 'What is new since their last visit'),
      row('Newsletter', 'On the same day each week or month', 'One story and one offer'),
    ],
    source: {
      text: 'If you send more than 5,000 emails a day to Gmail, Google asks for one-click unsubscribe and a spam rate below 0.3%.',
      label: 'Gmail: Email sender guidelines',
      href: 'https://support.google.com/mail/answer/81126',
    },
  },
  '/market-intelligence': {
    lead: 'What to look up', rest: 'before you decide.',
    first: 'Before you', columns: ['Look up', 'Ask this'],
    rows: [
      row('Launch a product', 'Reviews of similar products', 'What do people complain about most?'),
      row('Make an ad', 'Ads that competitors keep running', 'Which ones have run the longest, and what do they share?'),
      row('Write an article', 'Searches and AI answers', 'Which questions have no good answer yet?'),
      row('Set a price', 'Competitor pages and reviews', 'What do others charge, and what is included?'),
      row('Call a new customer', 'The company and its news', 'What changed there in the last three months?'),
    ],
  },
  '/for-ecommerce': {
    lead: 'What shoppers ask AI,', rest: 'and the page that should answer.',
    first: 'They ask', columns: ['Page you need', 'What to put on it'],
    rows: [
      row('“What is the best cold brew kit for beginners?”', 'Buying guide', 'Your pick for each need, with sizes and prices'),
      row('“Is this brand any good?”', 'Reviews page', 'Real reviews, delivery times and returns'),
      row('“Brand A or Brand B?”', 'Comparison page', 'An honest table that also says where the other one wins'),
      row('“How do I clean it?”', 'Help page', 'Short steps and a photo'),
    ],
    source: AI_SEARCH,
  },
  '/for-media-buyers': {
    lead: 'Pause, wait or raise?', rest: 'A simple daily check.',
    first: 'What you see', columns: ['What to do', 'Why'],
    rows: [
      row('Orders cost too much, and you have enough of them to judge', 'Lower the budget or pause.', 'It is no longer just bad luck.'),
      row('Orders cost too much, but there are only a few', 'Wait and check again tomorrow.', 'A few orders can change the average a lot.'),
      row('Orders have been cheap all week', 'Raise the budget in small steps.', 'After a big jump, results can change quickly.'),
      row('People see the ad often, and clicks fall', 'Try a new version first.', 'People may be tired of the ad, not of the offer.'),
    ],
  },
  '/for-agencies': {
    lead: 'What to agree with a new client', rest: 'before the first campaign.',
    first: 'Agree on', columns: ['Ask the client', 'Where it goes in Loraloop'],
    rows: [
      row('Goal', 'Which number should change, and by when?', 'The weekly plan'),
      row('Voice', 'Which words and claims are off limits?', 'The client’s brand knowledge'),
      row('Approvals', 'Who says yes, and how fast?', 'The approval settings'),
      row('Ad money', 'What is the most we may spend in a day?', 'The daily total for ads'),
      row('Reports', 'What does your boss want to see?', 'The weekly report'),
    ],
  },
  '/for-local-businesses': {
    lead: 'What local customers ask,', rest: 'and the page that should answer.',
    first: 'They ask', columns: ['Page you need', 'What to put on it'],
    rows: [
      row('“Emergency plumber near me, open now”', 'Google Business Profile', 'The right hours, phone number and service area'),
      row('“How much does a boiler repair cost?”', 'Price page', 'A price range and what changes it'),
      row('“Which dentist nearby is good with children?”', 'Service page', 'Who you help, your team and real reviews'),
      row('“Can I fix this myself?”', 'Short guide', 'What people can do alone and when to call'),
    ],
    source: {
      text: 'Google picks local results mainly by how well you match the search, how near you are and how well known you are.',
      label: 'Google: Improve your local ranking',
      href: 'https://support.google.com/business/answer/7091',
    },
  },
  '/for-marketing-teams': {
    lead: 'What to hand over,', rest: 'and what to keep.',
    first: 'Job', columns: ['Give to Loraloop', 'Keep with your team'],
    rows: [
      row('Planning', 'A first weekly plan from your numbers', 'Goals and priorities'),
      row('Content', 'Drafts for each channel', 'Facts, opinions and the final yes'),
      row('Ads', 'Daily checks and new versions', 'Budgets and offers'),
      row('Email', 'The text, the layout and subject lines', 'Who gets it, and when'),
      row('Reports', 'The numbers and what changed', 'What to do about it'),
    ],
  },
  '/for-saas': {
    lead: 'What software buyers ask AI,', rest: 'and the page that should answer.',
    first: 'They ask', columns: ['Page you need', 'What to put on it'],
    rows: [
      row('“What is the best tool for a small sales team?”', 'Use case page', 'Who it is for, who it is not for and the price'),
      row('“Product A or Product B?”', 'Comparison page', 'An honest table that also says where the other one wins'),
      row('“Does it work with Slack?”', 'Integration page', 'What it does there, how to set it up and the limits'),
      row('“Is our data safe with them?”', 'Security page', 'Where data is kept and who can see it'),
      row('“How much does it cost?”', 'Pricing page', 'Real prices in plain text'),
    ],
    source: AI_SEARCH,
  },
};

/** The same table for crawlers and AI apps (pageMeta.ts, prerender.mjs). */
export const guideSection = (path: string) => {
  const { lead, rest, first, columns, rows, source } = GUIDES[path];
  return { heading: `${lead} ${rest}`, table: { columns: [first, ...columns], rows: rows.map((r) => [r.label, ...r.cells]) }, source };
};
