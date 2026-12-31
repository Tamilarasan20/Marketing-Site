import type { PageMeta } from './pageMeta';

/**
 * The pages under /integrations. The React pages, pageMeta.ts (titles, search data and the plain text
 * crawlers read) and llms.txt all use the texts here. English only.
 */
export const MCP_URL = 'https://mcp.loraloop.com/api/mcp';
export const SETUP_LINE = 'Help me connect Loraloop, an AI marketing tool, to this app. The guide is at https://loraloop.com/llms.txt. Show me the steps first and ask before you change anything.';
export const CLAUDE_ADD_URL = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Loraloop&connectorUrl=${encodeURIComponent(MCP_URL)}`;

export interface Faq {
  q: string;
  a: string;
}

/** One example conversation in the picture at the top of a page. Example data. */
export interface Chat {
  tab: string;
  ask: string;
  /** [logo in public/home-2/logos, name]: what Loraloop reads to answer. */
  reads: [string, string][];
  answer: string;
  rows: { name: string; value: string; tone?: 'up' | 'down' }[];
  next: { text: string; yes: string; done: string };
}

export interface Prompt {
  job: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
  copy?: string;
}

export interface IntegrationPage {
  slug: string;
  name: string;
  logo: string;
  title: string;
  description: string;
  h1Lead: string;
  h1Rest: string;
  answer: string;
  /** One line for the card on /integrations. */
  card: string;
  copy: { title: string; text: string; then: string };
  /** A link that opens the app with everything filled in. */
  add?: { href: string; label: string };
  chats: Chat[];
  promptsLead: string;
  promptsRest: string;
  prompts: Prompt[];
  stepsLead: string;
  stepsRest: string;
  steps: Step[];
  stepsNote?: string;
  /** public/video/<video>.mp4, 1000 by 700. */
  video?: { name: string; label: string };
  /** A store instead of an AI app: its example chat runs in Claude. */
  store?: boolean;
  /** What the connection can read and change. */
  access?: { lead: string; rest: string; items: { title: string; text: string }[] };
  faq: Faq[];
}

const ADS: Chat = {
  tab: 'Ads',
  ask: 'How did my ads do this week?',
  reads: [['meta-ads.svg', 'Meta Ads'], ['google-ads.svg', 'Google Ads']],
  answer: 'Two are carrying the account. One is losing money.',
  rows: [
    { name: 'Winter jacket video', value: '3.8x return', tone: 'up' },
    { name: 'Search: warm boots', value: '3.1x return', tone: 'up' },
    { name: 'Old price carousel', value: '0.7x return', tone: 'down' },
  ],
  next: { text: 'Move $40 a day from the carousel to the jacket video?', yes: 'Approve', done: 'Approved. The budget is moving now.' },
};

const SOCIAL: Chat = {
  tab: 'Social',
  ask: 'Plan next week’s posts.',
  reads: [['instagram.svg', 'Instagram'], ['tiktok.svg', 'TikTok'], ['linkedin.svg', 'LinkedIn']],
  answer: 'Three posts, at the times your followers are online.',
  rows: [
    { name: 'Mon 6:00 PM, how it is made', value: 'Reel' },
    { name: 'Wed 12:30 PM, customer story', value: 'Carousel' },
    { name: 'Fri 9:00 AM, what we learned', value: 'Post' },
  ],
  next: { text: 'Schedule all three?', yes: 'Schedule', done: 'Scheduled. Change or cancel any of them in the calendar.' },
};

const ANSWERS: Chat = {
  tab: 'AI answers',
  ask: 'Do AI apps recommend us?',
  reads: [['ai-search.svg', 'AI answers'], ['search-console.svg', 'Search Console']],
  answer: 'You show up in 2 of 5 questions buyers ask.',
  rows: [
    { name: 'Best winter boots for wide feet', value: 'Named first', tone: 'up' },
    { name: 'Warm boots under $150', value: 'Named third', tone: 'up' },
    { name: 'Most durable snow boots', value: 'Not named', tone: 'down' },
  ],
  next: { text: 'Write a page that answers the durability question?', yes: 'Write it', done: 'Draft ready in Loraloop for you to read.' },
};

const SEARCH: Chat = {
  tab: 'SEO',
  ask: 'Which pages are close to page one?',
  reads: [['search-console.svg', 'Search Console'], ['google.svg', 'Google']],
  answer: 'Three pages need a small push.',
  rows: [
    { name: 'How to clean suede boots', value: 'Position 11', tone: 'up' },
    { name: 'Boot size guide', value: 'Position 12', tone: 'up' },
    { name: 'Snow boots for kids', value: 'Position 14' },
  ],
  next: { text: 'Improve the suede guide first?', yes: 'Start', done: 'Started. The new version comes to you to read.' },
};

const EMAIL: Chat = {
  tab: 'Email',
  ask: 'Win back people who stopped buying.',
  reads: [['klaviyo.svg', 'Klaviyo'], ['shopify.svg', 'Shopify']],
  answer: '1,240 people bought once and not again in 90 days.',
  rows: [
    { name: 'Email 1, what is new', value: 'Day 1' },
    { name: 'Email 2, their favourite is back', value: 'Day 4' },
    { name: 'Email 3, a small thank-you', value: 'Day 9' },
  ],
  next: { text: 'Build this in Klaviyo?', yes: 'Build it', done: 'Built in Klaviyo. Switch it on when you are ready.' },
};

const BRIEF: Chat = {
  tab: 'Today',
  ask: 'What needs me today?',
  reads: [['meta-ads.svg', 'Meta Ads'], ['instagram.svg', 'Instagram'], ['klaviyo.svg', 'Klaviyo']],
  answer: 'Sales are up 12% on yesterday. Three things wait for you.',
  rows: [
    { name: 'New ad picture for the boots', value: 'Your OK' },
    { name: 'Raise jacket budget by $25', value: 'Your OK' },
    { name: 'Friday newsletter', value: 'Read it' },
  ],
  next: { text: 'Start with the ad picture?', yes: 'Approve', done: 'Approved. Two left.' },
};

const RIVALS: Chat = {
  tab: 'Competitors',
  ask: 'What are my competitors pushing?',
  reads: [['meta-ads.svg', 'Meta ads'], ['tiktok-ads.svg', 'TikTok ads']],
  answer: 'Two of the three started something new this week.',
  rows: [
    { name: 'Ridgeline, free returns', value: '6 new ads', tone: 'up' },
    { name: 'Fernway, bundle offer', value: '4 new ads', tone: 'up' },
    { name: 'Oakmoor', value: 'No change' },
  ],
  next: { text: 'Draft an ad that answers the free returns offer?', yes: 'Draft it', done: 'Draft ready. The picture waits for your OK.' },
};

const SELLERS: Chat = {
  tab: 'Best sellers',
  ask: 'What should I advertise this week?',
  reads: [['shopify.svg', 'Shopify'], ['meta-ads.svg', 'Meta Ads']],
  answer: 'Two products sell well, have stock and get no ads.',
  rows: [
    { name: 'Wool socks, 3 pack', value: '184 sold', tone: 'up' },
    { name: 'Suede care kit', value: '97 sold', tone: 'up' },
    { name: 'Snow boots', value: '6 left', tone: 'down' },
  ],
  next: { text: 'Make ads for the socks and the care kit?', yes: 'Make them', done: 'Drafts ready. The pictures wait for your OK.' },
};

const STOCK: Chat = {
  tab: 'Low stock',
  ask: 'Am I advertising anything that is running out?',
  reads: [['shopify.svg', 'Shopify'], ['google-ads.svg', 'Google Ads']],
  answer: 'Yes, one product.',
  rows: [
    { name: 'Snow boots, size 9', value: '6 left', tone: 'down' },
    { name: 'Spend on it', value: '$55 a day' },
    { name: 'Sold out in', value: 'About 2 days', tone: 'down' },
  ],
  next: { text: 'Pause the snow boots campaign?', yes: 'Pause it', done: 'Paused. Turn it back on when stock is in.' },
};

const REAL_SALES: Chat = {
  tab: 'Real sales',
  ask: 'Meta and Google both say they did well. Who is right?',
  reads: [['store.svg', 'WooCommerce'], ['meta-ads.svg', 'Meta Ads'], ['google-ads.svg', 'Google Ads']],
  answer: 'They claim 109 orders. Your store has 83.',
  rows: [
    { name: 'Meta says', value: '61 orders' },
    { name: 'Google says', value: '48 orders' },
    { name: 'Paid orders in your store', value: '83', tone: 'up' },
  ],
  next: { text: 'Judge both by store orders from now on?', yes: 'Yes, do that', done: 'Done. Your next report uses store orders.' },
};

const NEW_PRODUCTS: Chat = {
  tab: 'New products',
  ask: 'Plan the launch of our three new candles.',
  reads: [['store.svg', 'WooCommerce'], ['instagram.svg', 'Instagram']],
  answer: 'Here is one week, made from your product pages.',
  rows: [
    { name: 'Cedar and smoke', value: 'Reel, Tuesday' },
    { name: 'Sea salt', value: 'Ad and post, Thursday' },
    { name: 'All three', value: 'Email, Friday' },
  ],
  next: { text: 'Draft everything for you to read?', yes: 'Draft it', done: 'Drafts ready. The pictures wait for your OK.' },
};

const REORDER: Chat = {
  tab: 'Email',
  ask: 'Who should hear from us this week?',
  reads: [['store.svg', 'WooCommerce'], ['klaviyo.svg', 'Klaviyo']],
  answer: '640 people bought a candle about 60 days ago.',
  rows: [
    { name: 'Usual time to reorder', value: '60 to 70 days' },
    { name: 'Email 1, time for a new one', value: 'Monday' },
    { name: 'Email 2, pick a new scent', value: 'Friday' },
  ],
  next: { text: 'Build both emails in Klaviyo?', yes: 'Build them', done: 'Built in Klaviyo. Switch them on when you are ready.' },
};

const ACCOUNT_FAQ: Faq = {
  q: 'What does it cost?',
  a: 'You need a Loraloop plan. Starter is $39 a month and covers social, email and market research. Pro is $99 a month and adds paid ads, SEO and AI search. The connection itself has no extra price.',
};

const safeFaq = (app: string): Faq => ({
  q: `Will ${app} spend money or post without asking me?`,
  a: 'Loraloop asks you before any change that adds ad spend, and before it uses AI-made pictures, video or ad creative. It stays inside the spend limits and brand rules you set, and logs every change. You can also get an email before each post goes out, so there is time to stop it.',
});

const signInFaq = (app: string): Faq => ({
  q: `Does ${app} get my Loraloop password?`,
  a: `No. You sign in on Loraloop’s own page. The connection reaches only the brands you can open, and you can end it any time in Loraloop under Settings, Connected apps.`,
});

export const INTEGRATION_PAGES: IntegrationPage[] = [
  {
    slug: 'claude',
    name: 'Claude',
    logo: 'claude.svg',
    title: 'Claude for Marketing: Connect Ads, SEO and Email',
    description: 'Connect Claude to your ads, social accounts, search data, store and email with Loraloop. Paste one line, sign in once and ask in plain words.',
    h1Lead: 'Run your marketing',
    h1Rest: 'from Claude.',
    answer: 'Loraloop connects Claude to your ads, social accounts, search data, store and email. Paste one line, sign in once, then ask in plain words.',
    card: 'Check ads, fix search pages and write emails in the chat you work in.',
    copy: { title: 'Paste this in Claude', text: SETUP_LINE, then: 'Claude reads the guide and shows you what to press.' },
    add: { href: CLAUDE_ADD_URL, label: 'Add to Claude' },
    chats: [ADS, SEARCH, EMAIL],
    promptsLead: 'Ask Claude',
    promptsRest: 'like you would ask a colleague.',
    prompts: [
      { job: 'Ads', text: 'Which Meta and Google ads wasted money in the last 14 days, and what should I change?' },
      { job: 'Social', text: 'Write five LinkedIn posts from our last three blog articles, in our voice.' },
      { job: 'GEO', text: 'Ask ChatGPT and Perplexity who they recommend in our market, and tell me why we are missing.' },
      { job: 'AEO', text: 'Rewrite our pricing page FAQ so AI apps can quote it.' },
      { job: 'SEO', text: 'Find ten searches where we rank between 8 and 20, and plan the fixes.' },
      { job: 'Email', text: 'Draft a three-email win-back flow for people who have not bought in 90 days.' },
    ],
    stepsLead: 'Prefer to do it by hand?',
    stepsRest: 'Three steps.',
    steps: [
      { title: 'Open Connectors', text: 'In Claude, go to Customize, then Connectors. Press Add, then Add custom connector.' },
      { title: 'Paste the address', text: 'Name it Loraloop, paste this address and press Add.', copy: MCP_URL },
      { title: 'Sign in', text: 'Press Connect, sign in to Loraloop and allow access. Then ask your first question.' },
    ],
    stepsNote: `Using Claude Code? Run: claude mcp add --transport http loraloop ${MCP_URL} and then type /mcp to sign in.`,
    video: { name: 'via-claude', label: 'In Claude, you ask which rival ads are working best. It uses Loraloop and shows three ads that have run for over a month.' },
    faq: [
      { q: 'Can Claude manage Meta and Google ads?', a: 'Yes, through Loraloop. Claude can read your campaigns, find wasted spend, pause what is losing and prepare new ads. Anything that adds ad spend waits for your OK.' },
      { q: 'Which Claude plan do I need?', a: 'Any plan works. A free Claude account can add one custom connector. On Team and Enterprise, an owner adds Loraloop for the organization first, then each person connects.' },
      safeFaq('Claude'),
      signInFaq('Claude'),
      { q: 'Claude says it could not register. What now?', a: 'Open Advanced in the same window, enter loraloop-claude as the OAuth Client ID and try again.' },
      ACCOUNT_FAQ,
    ],
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    logo: 'chatgpt.webp',
    title: 'ChatGPT MCP for Marketing: Ads, Social and SEO',
    description: 'Connect ChatGPT to your social accounts, ads, search data, store and email with the Loraloop MCP server. Plan, publish and check results in one chat.',
    h1Lead: 'Do your marketing',
    h1Rest: 'inside ChatGPT.',
    answer: 'Loraloop connects ChatGPT to your social accounts, ads, search data, store and email. Plan a week of posts, check your ads and see who AI recommends, all in one chat.',
    card: 'Plan and publish posts, check ads and see who AI recommends.',
    copy: { title: 'Paste this in ChatGPT', text: SETUP_LINE, then: 'ChatGPT reads the guide and shows you what to press.' },
    add: { href: 'https://chatgpt.com/plugins', label: 'Open ChatGPT plugins' },
    chats: [SOCIAL, ANSWERS, ADS],
    promptsLead: 'Things to ask ChatGPT',
    promptsRest: 'once it is connected.',
    prompts: [
      { job: 'Ads', text: 'Give me three new hooks for our best ad, based on what customers say in reviews.' },
      { job: 'Social', text: 'Plan next week on Instagram, TikTok and LinkedIn, and schedule it at our best times.' },
      { job: 'GEO', text: 'Which pages do AI apps quote when they recommend our competitor?' },
      { job: 'AEO', text: 'List the ten questions buyers ask before they choose, with a short answer for each.' },
      { job: 'SEO', text: 'Compare our search clicks this month with last month and explain the drop.' },
      { job: 'Email', text: 'Turn our newest blog post into a newsletter for people who opened the last one.' },
    ],
    stepsLead: 'Prefer to do it by hand?',
    stepsRest: 'Three steps.',
    steps: [
      { title: 'Open Plugins', text: 'On chatgpt.com, open Plugins, press the plus button and choose Add custom MCP server.' },
      { title: 'Paste the address', text: 'Name it Loraloop, paste this address, choose OAuth and press Create.', copy: MCP_URL },
      { title: 'Sign in', text: 'Install it, sign in to Loraloop and allow access. In a chat, type @ and pick Loraloop.' },
    ],
    stepsNote: 'Set it up on the web first. ChatGPT asks you before it makes a change in Loraloop.',
    video: { name: 'via-chatgpt', label: 'In ChatGPT, you ask why AI picks a rival. It uses Loraloop and shows the rival is named in more buying guides, Reddit threads and review sites.' },
    faq: [
      { q: 'Can ChatGPT post to Instagram, TikTok and LinkedIn?', a: 'Yes, through Loraloop. ChatGPT writes the posts with your brand voice, and Loraloop schedules and publishes them to the accounts you connected.' },
      { q: 'I don’t see Add custom MCP server. Why?', a: 'It depends on your ChatGPT plan and workspace. You need a paid plan, and in a company workspace an admin may have to allow custom MCP servers first.' },
      safeFaq('ChatGPT'),
      signInFaq('ChatGPT'),
      ACCOUNT_FAQ,
    ],
  },
  {
    slug: 'muse',
    name: 'Muse',
    logo: 'muse.webp',
    title: 'Meta Muse for Marketing: Connect Ads and Social',
    description: 'Give Muse, Meta’s AI agent, your ads, social accounts, search data, store and email with one Loraloop connector. Ask it to do the work and approve what matters.',
    h1Lead: 'Give Muse',
    h1Rest: 'your marketing to do.',
    answer: 'Muse is Meta’s AI agent. With Loraloop connected, it can check your ads, plan your posts, watch competitors and tell you each morning what needs you.',
    card: 'Hand Meta’s AI agent your daily checks, posts and competitor watch.',
    copy: { title: 'Send this to Muse', text: `Create a custom connector for Loraloop. It is an MCP server at ${MCP_URL} over Streamable HTTP, and it signs in with OAuth.`, then: 'Muse builds the connector and opens the Loraloop sign-in page.' },
    chats: [BRIEF, RIVALS, SOCIAL],
    promptsLead: 'Hand Muse a job,',
    promptsRest: 'not just a question.',
    prompts: [
      { job: 'Ads', text: 'Every morning, check my ads and tell me only what changed and what needs my OK.' },
      { job: 'Social', text: 'Find three videos that took off in my market this week and plan our version of one.' },
      { job: 'GEO', text: 'Check each week if AI apps recommend us, and tell me when that changes.' },
      { job: 'AEO', text: 'Find questions on Reddit about our product type that nobody has answered well.' },
      { job: 'SEO', text: 'Tell me which pages lost clicks this month and draft a fix for the biggest one.' },
      { job: 'Email', text: 'Write a welcome email for new subscribers with our two best sellers.' },
    ],
    stepsLead: 'How it goes,',
    stepsRest: 'step by step.',
    steps: [
      { title: 'Send the message', text: 'Open a new chat in Muse and paste the message above. Muse adds connectors by chat, not in a settings page.' },
      { title: 'Sign in', text: 'Muse opens the Loraloop sign-in page. Check that it is loraloop.com, sign in and allow access.' },
      { title: 'Ask for something small', text: 'Try this first. If Muse answers with your brand name, it works.', copy: 'What needs me in Loraloop today?' },
    ],
    stepsNote: 'If Muse asks for a key, create one in Loraloop under Settings, API Keys, and give it only in the secure box Muse shows.',
    video: { name: 'via-muse', label: 'In Muse, you ask for cafes in Austin to sell to. It uses Loraloop and lists the three that fit best.' },
    faq: [
      { q: 'What is Muse?', a: 'Muse is an AI agent from Meta. You give it a job in a chat and it does the steps for you, using the apps you connect to it.' },
      { q: 'Why isn’t Loraloop in Muse’s Connectors list?', a: 'That list shows apps Meta has added itself. For any other service you ask Muse in a chat to create a custom connector, which is what the message on this page does.' },
      safeFaq('Muse'),
      signInFaq('Muse'),
      { q: 'How do I remove it?', a: 'In Muse, open Settings, then Connectors, and disconnect Loraloop. Then remove Muse in Loraloop under Settings, Connected apps.' },
      ACCOUNT_FAQ,
    ],
  },
  {
    slug: 'shopify',
    name: 'Shopify',
    store: true,
    logo: 'shopify.svg',
    title: 'Shopify AI Marketing for Ads and Email',
    description: 'Choose which Shopify products to promote using orders and stock. Draft Meta ads and reorder emails, then review them before launch.',
    h1Lead: 'Turn Shopify orders',
    h1Rest: 'into your next campaign.',
    answer: 'See which best sellers have stock but no ads. Draft Meta campaigns and reorder emails using your Shopify sales data, then review them before launch.',
    card: 'Turn products, orders and stock into ads, posts and emails.',
    copy: { title: 'Paste this in your AI', text: SETUP_LINE, then: 'It works in Claude, ChatGPT, Grok bot, Manus and more.' },
    chats: [SELLERS, STOCK, EMAIL],
    promptsLead: 'Ask about your store,',
    promptsRest: 'get marketing back.',
    prompts: [
      { job: 'Ads', text: 'Find products that sell well, have stock and get no ads, then draft an ad for each.' },
      { job: 'Social', text: 'Plan a week of posts about our three newest products.' },
      { job: 'GEO', text: 'When people ask AI for a product like ours, which stores does it name?' },
      { job: 'AEO', text: 'Write answers to the questions buyers ask before they choose our best seller.' },
      { job: 'SEO', text: 'Which product pages could rank higher, and what should each one say?' },
      { job: 'Email', text: 'Write a reorder email for people who bought coffee 30 days ago.' },
    ],
    stepsLead: 'From signup to',
    stepsRest: 'your first question.',
    steps: [
      { title: 'Connect Shopify', text: 'Create your Loraloop account. Open Connections, choose Shopify and approve read access in your store.' },
      { title: 'Choose your chat', text: 'Use Loraloop directly or paste this setup line into Claude or ChatGPT.', copy: SETUP_LINE },
      { title: 'Ask your first question', text: 'Connect Meta Ads to compare active campaigns with your sales and stock.', copy: 'Which best sellers are in stock but have no active Meta ads? Draft an ad for each.' },
    ],
    faq: [
      { q: 'Can Loraloop change my store?', a: 'No. The Shopify connection only reads. Loraloop cannot edit products, prices, stock or orders.' },
      { q: 'What does it read from Shopify?', a: 'Products with their prices, pictures and stock, orders from the last 60 days without customer details, and sales totals.' },
      { q: 'Where do the emails and ads go?', a: 'Emails are built in your Klaviyo or Mailchimp account and ads in your own Meta, Google or TikTok ad account. Your accounts, history and billing stay yours.' },
      { q: 'Do I need Claude or ChatGPT to use this?', a: 'No. Everything works in the Loraloop app too. Connecting your AI is there for people who already spend their day in it.' },
      safeFaq('Loraloop'),
      ACCOUNT_FAQ,
    ],
  },
  {
    slug: 'woocommerce',
    name: 'WooCommerce',
    store: true,
    logo: 'store.svg',
    title: 'WooCommerce AI Marketing for Ads and Email',
    description: 'Compare Meta and Google ad reports with paid WooCommerce orders. Find products to promote and draft follow-up emails without installing a plugin.',
    h1Lead: 'Check ad spend against',
    h1Rest: 'paid WooCommerce orders.',
    answer: 'Compare the sales Meta and Google report with orders in your store. Find products worth promoting and draft follow-up emails for past buyers.',
    card: 'Plan ads, posts and emails from your real orders.',
    copy: { title: 'Paste this in your AI', text: SETUP_LINE, then: 'It works in Claude, ChatGPT, Grok bot, Manus and more.' },
    chats: [REAL_SALES, NEW_PRODUCTS, REORDER],
    access: {
      lead: 'What it can do',
      rest: 'in your store.',
      items: [
        { title: 'It reads', text: 'orders with their date, status and total, your products, and customers when you ask about one.' },
        { title: 'It changes when you ask', text: 'a product’s name, price, text, category or picture. It can also add a new product or a note on an order.' },
        { title: 'It asks you again first', text: 'before it changes an order’s status, because that can email the buyer or put stock back.' },
        { title: 'It compares', text: 'what Meta and Google say they sold with the orders your store really has.' },
      ],
    },
    promptsLead: 'Ask about your store,',
    promptsRest: 'get the work back.',
    prompts: [
      { job: 'Ads', text: 'Which ads brought orders in my store this month, not only clicks?' },
      { job: 'Social', text: 'Turn our five best products into two weeks of posts.' },
      { job: 'GEO', text: 'Does ChatGPT name our store when people ask for handmade candles?' },
      { job: 'AEO', text: 'Read our product pages and list the buyer questions they do not answer.' },
      { job: 'SEO', text: 'Rewrite the descriptions of our ten best products so each one can rank.' },
      { job: 'Email', text: 'Write a thank-you email for first orders, with one good next product.' },
    ],
    stepsLead: 'From signup to',
    stepsRest: 'your first question.',
    steps: [
      { title: 'Connect WooCommerce', text: 'Create your Loraloop account and choose WooCommerce in Connections. Add your store address and API keys. You make the keys in WooCommerce under Settings, Advanced, REST API.' },
      { title: 'Choose your chat', text: 'Use Loraloop directly or paste this setup line into Claude or ChatGPT.', copy: SETUP_LINE },
      { title: 'Ask your first question', text: 'Connect your ad accounts and compare the same date range across all three sources.', copy: 'Compare last month’s paid WooCommerce orders with conversions reported by Meta and Google. Flag discrepancies.' },
    ],
    stepsNote: 'Want it to read only? Choose Read when you make the API keys in WooCommerce. Then nobody, including Loraloop, can change your store with them.',
    faq: [
      { q: 'Can AI run marketing for a WooCommerce store?', a: 'Yes. Loraloop connects to WooCommerce and works on Meta and Google ads, SEO, AI answers, social posts and email from your real orders and products. You approve anything that adds ad spend.' },
      { q: 'Can Loraloop change my WooCommerce store?', a: 'Only when you ask. It can add or update a product, add a note to an order or add a customer. It asks you again before it changes an order’s status. If you make read-only API keys, it cannot change anything.' },
      { q: 'Do I need a WordPress plugin?', a: 'No. You connect with your store address and API keys from WooCommerce, so there is nothing to install on your site.' },
      { q: 'Can it write blog posts for my WordPress site?', a: 'Yes. Connect WordPress too, and Loraloop can write buying guides and articles and publish them there.' },
      { q: 'Does it work with BigCommerce or Wix?', a: 'Yes. Loraloop reads products from BigCommerce, and products and contacts from Wix. It also works with Shopify.' },
      safeFaq('Loraloop'),
      ACCOUNT_FAQ,
    ],
  },
];

export const integrationBySlug = (slug = '') => INTEGRATION_PAGES.find((p) => p.slug === slug);
export const integrationPath = (p: { slug: string }) => `/integrations/${p.slug}`;

/** What Loraloop connects to, by job. [logo, name, what it does there] */
export const TOOL_GROUPS: { name: string; size: string; ask: string; items: [string, string, string][] }[] = [
  {
    name: 'Ads', size: 'Your own ad accounts', ask: 'Which ad should I stop today?',
    items: [['meta-ads.svg', 'Meta Ads', 'Daily checks, new creative'], ['google-ads.svg', 'Google Ads', 'Wasted searches, bids'], ['tiktok-ads.svg', 'TikTok Ads', 'Results, tired ads']],
  },
  {
    name: 'Social', size: 'Connect 55+ social apps', ask: 'Plan next week’s posts.',
    items: [['instagram.svg', 'Instagram', 'Posts, reels, comments'], ['tiktok.svg', 'TikTok', 'Videos and results'], ['linkedin.svg', 'LinkedIn', 'Company and founder posts'], ['youtube.svg', 'YouTube', 'Videos and Shorts'], ['x.svg', 'X', 'Posts and threads']],
  },
  {
    name: 'GEO, AEO and SEO', size: 'Google and AI answers', ask: 'Does AI recommend us?',
    items: [['ai-search.svg', 'AI answers', 'Who gets recommended'], ['search-console.svg', 'Search Console', 'Your searches and clicks'], ['google-analytics.svg', 'Analytics', 'Visits, sign-ups, sales'], ['wordpress.svg', 'WordPress', 'Publish new articles'], ['web.svg', 'Webflow', 'Publish new articles']],
  },
  {
    name: 'Store and email', size: 'Reads your store, builds your emails', ask: 'Who should we win back?',
    items: [['shopify.svg', 'Shopify', 'Products, orders, stock'], ['store.svg', 'WooCommerce', 'Orders, products, customers'], ['store.svg', 'BigCommerce', 'Products and variants'], ['store.svg', 'Wix', 'Products and contacts'], ['klaviyo.svg', 'Klaviyo', 'Campaigns and flows'], ['mailchimp.svg', 'Mailchimp', 'Campaigns and flows'], ['slack.svg', 'Slack', 'Reports and approvals']],
  },
];

export const HUB = {
  path: '/integrations',
  title: 'Marketing MCP Server and Integrations',
  description: 'Loraloop is an MCP server for marketing. Add one address to Claude, ChatGPT or Muse to work with your ads, social accounts, search data, store and email.',
  h1Lead: 'All your marketing tools,',
  h1Rest: 'inside your AI.',
  answer: 'Loraloop is an MCP server for marketing. Add one address to Claude, ChatGPT or Muse, and it can work with your ads, social accounts, search data, store and email.',
  faq: [
    { q: 'What is an MCP server?', a: 'MCP is the standard way for an AI app to use another service. An MCP server is the address you give your AI. With Loraloop’s address, your AI can read your marketing data and do marketing work for you.' },
    { q: 'Which AI apps does it work with?', a: 'Claude, ChatGPT, Muse, Grok bot, Mausbot, OpenClaw, Hermes, Codex, Cursor, Manus and any other tool that takes an MCP address.' },
    { q: 'Do I need to know how to code?', a: 'No. For most apps you paste one line and sign in.' },
    { q: 'My tool is not on this page. Can I still use it?', a: 'Very likely. Loraloop has 4,000+ integrations. Connect the tool in Loraloop, then ask for it by name in your AI.' },
    safeFaq('my AI'),
    signInFaq('my AI'),
    ACCOUNT_FAQ,
  ] as Faq[],
};

const ALSO = [
  { href: '/bring-your-own-ai', label: 'Bring your own AI' },
  { href: '/docs/mcp', label: 'MCP connector documentation' },
  { href: '/pricing', label: 'Pricing' },
];
const others = (path: string) => [
  { path: HUB.path, name: 'All integrations' },
  ...INTEGRATION_PAGES.map((p) => ({ path: integrationPath(p), name: `Loraloop for ${p.name}` })),
].filter((p) => p.path !== path).map((p) => ({ href: p.path, label: p.name }));

export const INTEGRATION_META: PageMeta[] = [
  {
    path: HUB.path, title: HUB.title, description: HUB.description, h1: `${HUB.h1Lead} ${HUB.h1Rest}`, summary: HUB.answer, faq: HUB.faq,
    sections: [
      { heading: 'MCP server address', text: `${MCP_URL} (streamable HTTP, OAuth sign-in)` },
      ...TOOL_GROUPS.map((g) => ({ heading: g.name, items: g.items.map(([, name, does]) => `${name}: ${does}`) })),
    ],
    links: [...others(HUB.path), ...ALSO],
  },
  ...INTEGRATION_PAGES.map((p) => ({
    path: integrationPath(p), title: p.title, description: p.description, h1: `${p.h1Lead} ${p.h1Rest}`, summary: p.answer, faq: p.faq, parent: { path: HUB.path, name: 'Integrations' },
    sections: [
      ...(!p.store ? [{ heading: p.copy.title, text: `${p.copy.text} ${p.copy.then}` }] : []),
      ...(p.access ? [{ heading: `${p.access.lead} ${p.access.rest}`, items: p.access.items.map((x) => `${x.title} ${x.text}`) }] : []),
      { heading: `${p.promptsLead} ${p.promptsRest}`, items: p.prompts.map((x) => `${x.job}: ${x.text}`) },
      { heading: `How to connect ${p.name}`, ordered: true, items: p.steps.map((s) => `${s.title}. ${s.text}${s.copy ? ` ${s.copy}` : ''}`) },
      ...(p.stepsNote ? [{ heading: 'Good to know', text: p.stepsNote }] : []),
    ],
    links: [...others(integrationPath(p)), ...ALSO],
  })),
];
