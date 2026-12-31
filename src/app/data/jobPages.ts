/** The ads, SEO and email pages. They share the layout of /aeo. The names and numbers in the examples are made up. */
import type { GrowthPage } from './growthPages';

const LOGOS = '/home-2/logos/';
const tool = (name: string, file: string) => ({ name, logo: LOGOS + file });

const META_ADS = tool('Meta Ads', 'meta-ads.svg');
const GOOGLE_ADS = tool('Google Ads', 'google-ads.svg');
const TIKTOK_ADS = tool('TikTok Ads', 'tiktok-ads.svg');
const SHOPIFY = tool('Shopify', 'shopify.svg');
const ANALYTICS = tool('Google Analytics', 'google-analytics.svg');
const SEARCH_CONSOLE = tool('Search Console', 'search-console.svg');
const WORDPRESS = tool('WordPress', 'wordpress.svg');
const KLAVIYO = tool('Klaviyo', 'klaviyo.svg');
const MAILCHIMP = tool('Mailchimp', 'mailchimp.svg');

export const ADS_PAGE: GrowthPage = {
  path: '/ai-ads-manager',
  title: 'AI Ads Manager for Meta, Google and TikTok',
  description: 'Sam checks your Meta, Google and TikTok ads every day, finds wasted spend and prepares new ads. Anything that adds spend waits for your approval.',
  h1Lead: 'Stop paying for ads',
  h1Rest: 'that don’t sell.',
  lead: 'Sam checks your ad accounts every day, finds where the money goes to waste and prepares fresh ads. Your spend never goes up without your yes.',
  who: { img: '/mascots/sam.webp', alt: 'Sam, the AI ads manager' },
  location: 'ads',
  board: {
    title: 'What Sam found this morning',
    figures: [
      { name: 'Ads checked', value: '24' },
      { name: 'Losing money', value: '2' },
      { name: 'Waiting for you', value: '2' },
    ],
    rows: [
      { logo: META_ADS.logo, what: 'Video ad “Morning ritual”', note: 'People saw it 4.8 times each, and clicks are falling.', status: 'Paused by Sam', done: true },
      { logo: GOOGLE_ADS.logo, what: 'Search word “free coffee”', note: 'It cost $86 in 30 days and brought no orders.', status: 'Block it?', done: false },
      { logo: TIKTOK_ADS.logo, what: 'Video ad “Pour-over at home”', note: 'An order costs $14. Your goal is $20.', status: 'Raise to $70 a day?', done: false },
    ],
  },
  definition: {
    q: 'What is an AI ads manager?',
    a: 'An AI ads manager is software that does the daily work of paid ads. It checks results, finds wasted spend, prepares new ads and suggests budget changes. In Loraloop this is Sam, an AI teammate who works inside your own ad accounts. You approve anything that adds spend.',
  },
  tools: [META_ADS, GOOGLE_ADS, TIKTOK_ADS, SHOPIFY, ANALYTICS],
  stepsLead: 'Find the waste first.',
  stepsRest: 'Then make better ads.',
  steps: [
    { title: 'Connect your accounts', body: 'Sam reads the campaigns you already have. Nothing gets rebuilt, and your history and billing stay in your own ad accounts.' },
    { title: 'See what wastes money', body: 'You get a short list: search words that never sell, ads people have seen too often and campaigns that compete with each other.' },
    { title: 'Get a fresh ad', body: 'Say what you sell and who should see it. Sam prepares the text and the picture or video, and you see the ad as it will look.' },
    { title: 'Say yes, then switch it on', body: 'A new campaign starts paused. You turn it on when you are ready, and Sam checks it every day after that.' },
  ],
  asks: [
    'Where did we waste the most ad money last month?',
    'Which ads have people seen too often?',
    'Make three new versions of our best ad.',
  ],
  compare: {
    lead: 'Sam, an agency',
    rest: 'or doing it yourself?',
    columns: ['Sam', 'An agency', 'Yourself'],
    rows: [
      { label: 'Cost', cells: ['Part of Pro, from $99 a month', 'A monthly fee or a share of ad spend', 'Your time'] },
      { label: 'Account checks', cells: ['Every day', 'As agreed in the contract', 'When you find time'] },
      { label: 'New ads', cells: ['Whenever you ask', 'As agreed in the contract', 'When you make them'] },
      { label: 'Smallest ad budget', cells: ['No minimum', 'Many set a minimum', 'No minimum'] },
      { label: 'Raises spend without asking', cells: ['Never', 'Depends on the contract', 'You decide'] },
    ],
  },
  faq: [
    { q: 'What can Sam do without asking me?', a: 'Check your accounts, pause an ad that loses money and lower a budget or a bid. Sam tells you afterwards. More spend always waits for you, and so do ads made by AI and new campaigns. You can make the rules stricter, so that a pause asks first too.' },
    { q: 'Which ad platforms does Sam work with?', a: 'Meta (Facebook and Instagram), Google Ads and TikTok Ads. Sam works inside your own accounts.' },
    { q: 'Does Sam make the ads too?', a: 'Yes. Sam writes the text and prepares the picture or video with Leo and Mia, the design and video teammates. You see the ad as it will look, and you approve it before it can run.' },
    { q: 'How much should I spend to start?', a: 'Start with an amount you can lose without worry and run it for one to two weeks. Then look at what each order cost, and raise the best campaign in small steps. You set one daily total for all ads, and Sam plans inside it.' },
    { q: 'Can you promise a better return?', a: 'No. It depends on your product, your offer and your market. What Sam can do is look every day, show you what each change did and stop the ads that lose money.' },
    { q: 'What does it cost?', a: 'Ads are part of Pro, from $99 a month. You pay Meta, Google and TikTok directly for the ads. Loraloop takes no share of your ad spend.' },
  ],
  links: [
    { href: '/free-meta-ads-audit', label: 'Meta ads audit' },
    { href: '/for-media-buyers', label: 'Loraloop for media buyers' },
    { href: '/creators', label: 'Creator campaigns' },
    { href: '/docs/ads', label: 'How to run ads, step by step' },
    { href: '/docs/ad-budgets', label: 'How ad budgets and limits work' },
    { href: '/blog/creative-fatigue-meta-ads-detect-and-fix', label: 'When people are tired of your ad' },
    { href: '/tools/break-even-roas-calculator', label: 'Break-even ROAS calculator' },
    { href: '/pricing', label: 'Pricing' },
  ],
  closing: { lead: 'Find the waste', rest: 'before you spend more.' },
};

export const SEO_PAGE: GrowthPage = {
  path: '/ai-seo-geo-strategist',
  title: 'AI SEO Agent for Google and AI Answers',
  description: 'Sophie finds searches you can win, writes the article and improves the pages you have, for Google and for AI answers. You approve before it goes live.',
  h1Lead: 'Get found on Google',
  h1Rest: 'by people ready to buy.',
  lead: 'Sophie finds the searches you can win, writes the page and improves the ones you have. You read it, correct it and approve it before it goes live.',
  who: { img: '/mascots/sophie.webp', alt: 'Sophie, the AI SEO agent' },
  location: 'seo',
  board: {
    title: 'Searches you can win next',
    figures: [
      { name: 'Close to page one', value: '3' },
      { name: 'SEO score of the draft', value: '82' },
      { name: 'GEO score of the draft', value: '78' },
    ],
    rows: [
      { logo: SEARCH_CONSOLE.logo, what: '“cold brew kit”', note: 'Place 12 on Google. The page needs a size guide and a short answer.', status: 'Page change ready', done: false },
      { logo: `${LOGOS}google.svg`, what: '“how long to steep cold brew”', note: 'People ask this, and no page on your site answers it.', status: 'Article ready', done: false },
      { logo: WORDPRESS.logo, what: '“best coffee for cold brew”', note: 'This guide lost visitors, so Sophie updated it.', status: 'Published after your yes', done: true },
    ],
  },
  definition: {
    q: 'What is an AI SEO agent?',
    a: 'An AI SEO agent does the regular work that helps people find your site. It looks for searches worth winning, writes articles, improves old pages and checks what moved. In Loraloop this is Sophie. Sophie writes for Google and for AI apps such as ChatGPT, because both look for clear answers and facts they can check.',
  },
  tools: [SEARCH_CONSOLE, ANALYTICS, WORDPRESS, SHOPIFY],
  stepsLead: 'From a search',
  stepsRest: 'to a page that answers it.',
  steps: [
    { title: 'Pick a search you can win', body: 'Sophie looks at what people search and ask, and at where you already stand. You see which one to try first and why.' },
    { title: 'Check the plan', body: 'You see the main question, the headings and what other pages leave out before the writing starts.' },
    { title: 'Read the article', body: 'It opens with a short answer. Correct the facts and add what only you know. Two scores show how ready it is for Google and for AI apps.' },
    { title: 'Publish and look again', body: 'Approve it, and it goes to WordPress or Webflow. For any other site, copy the text. Then ask Sophie to check it every week.' },
  ],
  asks: [
    'Which of our pages are close to page one?',
    'Which pages lost the most visitors, and what should we change?',
    'Find five questions our buyers ask and write the first article.',
  ],
  compare: {
    lead: 'Sophie, an agency',
    rest: 'or doing it yourself?',
    columns: ['Sophie', 'An agency', 'Yourself'],
    rows: [
      { label: 'Cost', cells: ['Part of Pro, from $99 a month', 'A monthly fee', 'Tools and your time'] },
      { label: 'Finding topics', cells: ['From your own search data', 'As agreed in the contract', 'By hand'] },
      { label: 'AI answers', cells: ['Part of every article', 'Sometimes an extra service', 'Easy to forget'] },
      { label: 'Old pages', cells: ['Checked whenever you ask, or every week', 'As agreed in the contract', 'When you find time'] },
      { label: 'Goes live without asking', cells: ['Not unless you allow it', 'Depends on the contract', 'You decide'] },
    ],
  },
  faq: [
    { q: 'How are SEO, AEO and GEO different?', a: 'SEO helps your page show up in search results. AEO and GEO are two names for getting your brand named in the answers AI apps write. Good pages help with both, so Sophie works on them together.' },
    { q: 'Does Sophie write the whole article?', a: 'Yes. You get a full draft in your tone, with headings, common questions and links. Always check names, numbers and medical or legal claims yourself before you publish.' },
    { q: 'Where can articles go?', a: 'Straight to WordPress or Webflow when you connect them. For any other site, copy the finished text.' },
    { q: 'Can Sophie improve pages I already have?', a: 'Yes, and that is often the better place to start. Connect Google Search Console, and Sophie shows which pages lost visitors or are close to page one, and what to change on each.' },
    { q: 'How long until I see results?', a: 'Usually weeks to months. Nobody can promise you a place on Google. What helps is answering real questions well, keeping pages up to date and doing more of what works.' },
    { q: 'What does it cost?', a: 'SEO and AI answers are part of Pro, from $99 a month. Writing uses AI credits from your plan. An article uses 2.' },
  ],
  links: [
    { href: '/aeo', label: 'Check your brand in AI answers' },
    { href: '/organic-marketing', label: 'Organic marketing with Loraloop' },
    { href: '/market-intelligence', label: 'See what works in your market' },
    { href: '/docs/articles', label: 'How to write an article, step by step' },
    { href: '/blog/geo-vs-seo-2026', label: 'GEO and SEO compared' },
    { href: '/tools/aeo-checker', label: 'AEO checker' },
    { href: '/pricing', label: 'Pricing' },
  ],
  closing: { lead: 'Find the first search', rest: 'you can win.' },
};

export const EMAIL_PAGE: GrowthPage = {
  path: '/ai-email-marketer',
  title: 'AI Email Marketer for Klaviyo and Mailchimp',
  description: 'Elliot writes newsletters, welcome emails, left cart reminders and win-back emails in your voice. You read and test each one, and nothing sends without your yes.',
  h1Lead: 'Bring customers back',
  h1Rest: 'with emails that sound like you.',
  lead: 'Elliot writes your newsletters, welcome emails and left cart reminders. You read them, send yourself a test and say yes. Only then do they go out.',
  who: { img: '/mascots/elliot.webp', alt: 'Elliot, the AI email marketer' },
  location: 'email',
  board: {
    title: 'A reminder for left carts',
    figures: [
      { name: 'Left a cart this month', value: '148' },
      { name: 'Emails in the series', value: '3' },
      { name: 'Discount needed', value: 'None' },
    ],
    rows: [
      { when: 'Same day', what: '“Still thinking it over?”', note: 'Shows what they left. Friendly, with no pressure.', status: 'Approved', done: true },
      { when: 'Day 2', what: '“Delivery is on us”', note: 'One offer and one button.', status: 'Waits for your yes', done: false },
      { when: 'Day 5', what: '“Three things people ask first”', note: 'Answers on size, taste and returns.', status: 'Waits for your yes', done: false },
    ],
  },
  definition: {
    q: 'What is an AI email marketer?',
    a: 'An AI email marketer writes and prepares the emails a business sends to its customers: newsletters, welcome emails, cart reminders and win-back emails. In Loraloop this is Elliot. Elliot works with Klaviyo, Mailchimp or Loraloop’s own newsletter, writes in your tone and sends nothing until you approve it.',
  },
  tools: [KLAVIYO, MAILCHIMP, SHOPIFY],
  stepsLead: 'Say what is new.',
  stepsRest: 'Elliot writes the email.',
  steps: [
    { title: 'Tell Elliot the news', body: 'One sentence is enough: what is new and who should hear about it. If you have no idea what to send, ask for three.' },
    { title: 'Read the draft', body: 'You get the subject line, the text and the layout in your tone. Ask for changes in your own words.' },
    { title: 'Send yourself a test', body: 'Open it on your phone. Check the price, the end date and the links, because a sent email cannot be called back.' },
    { title: 'Approve, then see what worked', body: 'Send it now or pick a time. A week later, ask which subject people opened, what they clicked and what they bought.' },
  ],
  asks: [
    'Write a friendly email for people who left a cart.',
    'Build a welcome series of three emails.',
    'Win back people who have not bought for 90 days.',
  ],
  compare: {
    lead: 'Elliot, an agency',
    rest: 'or doing it yourself?',
    columns: ['Elliot', 'An agency', 'Yourself'],
    rows: [
      { label: 'Cost', cells: ['Newsletters from $39 a month', 'A monthly fee', 'Your time'] },
      { label: 'Newsletters', cells: ['Whenever you ask', 'As agreed in the contract', 'When you find time'] },
      { label: 'Automatic emails', cells: ['Set up in a chat, on Pro', 'Sometimes an extra fee', 'You build each one'] },
      { label: 'Ideas', cells: ['From your products and past emails', 'You explain what you need', 'You start from nothing'] },
      { label: 'Sends without asking', cells: ['Never', 'Depends on the contract', 'You decide'] },
    ],
  },
  faq: [
    { q: 'Will Elliot send an email without asking me?', a: 'No. Every newsletter waits for your yes. An automatic email, such as a welcome email, starts only after you turn it on. From then on it sends by itself, and you can pause it at any time.' },
    { q: 'Which email tools does Elliot work with?', a: 'Klaviyo and Mailchimp. If you have neither, you can use Loraloop’s own newsletter.' },
    { q: 'Which email should I set up first?', a: 'A welcome email, because people are most interested on the day they join. If you have a shop, a left cart reminder comes next. After that, try an email for people who have not bought for a while.' },
    { q: 'Do I need an online shop?', a: 'No. Newsletters and welcome emails work without one. Left cart reminders need a connected shop.' },
    { q: 'Who can I send emails to?', a: 'Only people who agreed to get them, and every email needs a way to stop. This is the law in many countries, and it helps you stay out of the spam folder.' },
    { q: 'What does it cost?', a: 'Newsletters start on Starter, from $39 a month. Automatic emails are part of Pro, from $99 a month. An email campaign uses 3 AI credits from your plan.' },
  ],
  links: [
    { href: '/for-ecommerce', label: 'Loraloop for online stores' },
    { href: '/organic-marketing', label: 'Organic marketing with Loraloop' },
    { href: '/docs/newsletters', label: 'How to send a newsletter, step by step' },
    { href: '/docs/email-flows', label: 'How to set up automatic emails' },
    { href: '/blog/after-black-friday-retention-plan-shopify', label: 'After Black Friday: a 30-day plan' },
    { href: '/pricing', label: 'Pricing' },
  ],
  closing: { lead: 'Write the first one', rest: 'today.' },
};
