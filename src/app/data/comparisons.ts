/**
 * Data for the evergreen comparison pages at /compare/<slug>. These target buyer-intent queries
 * ("loraloop vs madgicx", "madgicx alternative") and stay updated independently of the blog.
 * Competitor cells describe what each product is generally known for; never state competitor prices.
 */
export interface Comparison {
  slug: string;
  competitor: string;
  competitorUrl: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  /** One-paragraph verdict, quoted by AI engines. */
  verdict: string;
  table: { headers: [string, string, string]; rows: [string, string, string][] };
  chooseCompetitor: string[];
  chooseLoraloop: string[];
  faq: { q: string; a: string }[];
  /** Long-form blog post for this comparison. */
  blogSlug: string;
  updated: string;
  /** Line above the sign-up button. */
  cta?: string;
}

export const comparisons: Comparison[] = [
  {
    slug: 'loraloop-vs-peec-ai',
    competitor: 'Peec AI',
    competitorUrl: 'https://peec.ai',
    title: 'Loraloop vs Peec AI',
    seoTitle: 'Loraloop vs Peec AI (2026): Which One Fits Your Team?',
    description: 'Peec AI tracks many questions in AI answers every day. Loraloop checks fewer, and also does SEO, social, ads and email. See which one fits your team.',
    intro: 'Peec AI and Loraloop both ask AI apps the questions your customers ask, and show who gets named. Peec AI is built for AI search: many questions, every day, with reports and an agent that helps you act on them. Loraloop is an AI marketing team. It checks a short list of questions, then drafts the page changes and does your other marketing work too.',
    verdict: 'Choose Peec AI if AI search is a job of its own in your team and you need daily numbers on many questions. Choose Loraloop if eight questions are enough and you want one team for AI answers, articles, social posts, ads and email.',
    table: {
      headers: ['Compared on', 'Peec AI', 'Loraloop'],
      rows: [
        ['What it is', 'A tool for AI search: tracking, actions and an agent', 'An AI marketing team that also checks AI answers'],
        ['AI apps it checks', 'Three models you choose on the listed plans; all models on Enterprise', 'Claude, ChatGPT, Grok, Muse and Gemini'],
        ['Questions you can track', '50 to 350 on the listed plans; custom on Enterprise', 'Up to eight, which you can change any time'],
        ['How often', 'Daily; daily or weekly on Enterprise', 'When you ask, or once a week'],
        ['Help with fixes', 'Recommended actions, an agent that uses monthly credits, and connectors that send approved changes to your CMS', 'Sophie drafts short answers, FAQs and page changes for your approval'],
        ['Other marketing work', 'AI search is the focus', 'SEO, social posts, ads, email and creators, in one place'],
        ['Price (December 2026)', 'See peec.ai/pricing for current plans', 'Part of Pro, from $99 a month. A check uses credits from your plan, shown before it starts'],
        ['Best for', 'Marketing teams and agencies that report on AI search', 'Small teams that want the check and the fixes in one place'],
      ],
    },
    chooseCompetitor: [
      'You want to follow dozens or hundreds of questions every day.',
      'Several people need the reports. Peec AI lists unlimited users on every plan.',
      'You report in Looker Studio, which comes with its Advanced plan.',
      'You need an AI app that Loraloop does not check, such as Perplexity.',
    ],
    chooseLoraloop: [
      'You want AI answers handled together with the rest of your marketing.',
      'You also need SEO articles, social posts, ads or email.',
      'You sell on Shopify, WooCommerce, BigCommerce or Wix and want your products used in the work.',
      'You want to approve every change before it goes live.',
    ],
    faq: [
      { q: 'Is Loraloop a Peec AI alternative?', a: 'For a small team, yes: both show if AI apps name your brand. For daily tracking of many questions, no: Loraloop checks up to eight questions, when you ask or once a week. Peec AI is the stronger tracker.' },
      { q: 'Which one checks more AI apps?', a: 'Peec AI offers a longer list of models, though its listed plans include three that you choose. Loraloop checks five in every run: Claude, ChatGPT, Grok, Muse and Gemini.' },
      { q: 'Can I use both?', a: 'Yes. Some teams track with one tool and use another to write. Loraloop can draft page changes from questions you bring from any tracker.' },
      { q: 'Can either tool make ChatGPT recommend my brand?', a: 'No. AI apps write a new answer each time, so no tool can promise a mention. Both show where you stand and which websites the answers use, so you know what to improve.' },
    ],
    blogSlug: 'best-aeo-tools-online-stores',
    updated: 'December 31, 2026',
    cta: 'See who AI apps name when shoppers ask. AI answer checks come with Pro, from $99 a month.',
  },
  {
    slug: 'loraloop-vs-otterly-ai',
    competitor: 'OtterlyAI',
    competitorUrl: 'https://otterly.ai',
    title: 'Loraloop vs OtterlyAI',
    seoTitle: 'Loraloop vs OtterlyAI (2026): Which AEO Tool Fits You?',
    description: 'OtterlyAI lists 12 AI engines and daily checks. Loraloop checks five AI apps and drafts the fixes. Compare engines, credits and who each one suits.',
    intro: 'OtterlyAI and Loraloop both show if AI apps name your brand and which websites they use. OtterlyAI gives you a long list of engines to choose from and daily checks. Loraloop checks five AI apps on a short list of questions, then drafts what to change, next to your SEO, social, ads and email.',
    verdict: 'Choose OtterlyAI if you want to pick your engines and track them daily. Choose Loraloop if you want one run across five AI apps and someone to draft the fixes for your approval.',
    table: {
      headers: ['Compared on', 'OtterlyAI', 'Loraloop'],
      rows: [
        ['What it is', 'A tool for tracking brands across AI engines', 'An AI marketing team that also checks AI answers'],
        ['AI apps it checks', '12 engines to choose from; plans differ in how many you can use, and each check uses credits', 'Claude, ChatGPT, Grok, Muse and Gemini'],
        ['Questions you can track', 'Depends on your credits, engines and how often you check', 'Up to eight, which you can change any time'],
        ['How often', 'Daily; daily or weekly on Premium and Enterprise', 'When you ask, or once a week'],
        ['Help with fixes', 'Recommendations and website audits', 'Sophie drafts short answers, FAQs and page changes for your approval'],
        ['Other marketing work', 'AI search is the focus', 'SEO, social posts, ads, email and creators, in one place'],
        ['Price (December 2026)', 'See otterly.ai/pricing for current plans', 'Part of Pro, from $99 a month. A check uses credits from your plan, shown before it starts'],
        ['Best for', 'Teams that want to choose their engines', 'Small teams that want the check and the fixes in one place'],
      ],
    },
    chooseCompetitor: [
      'You need Google AI Overviews, AI Mode, Perplexity or Bing.',
      'You want daily tracking.',
      'You run audits for clients before they sign.',
    ],
    chooseLoraloop: [
      'You care about Grok and Muse as well as ChatGPT, Claude and Gemini, in every run.',
      'You want page changes, FAQs and articles drafted for you.',
      'You want AI answers, social posts, ads and email in one place.',
      'You want to approve every change before it goes live.',
    ],
    faq: [
      { q: 'Is Loraloop an OtterlyAI alternative?', a: 'Partly. Both check AI answers. OtterlyAI has more engines and daily checks. Loraloop has fewer questions and engines, but it also drafts the fixes and does your other marketing.' },
      { q: 'How do OtterlyAI credits work?', a: 'One credit is one question checked once on one engine. When we checked its pricing page in December 2026, Claude and DeepSeek counted as 3 credits, Grok as 8 and Meta Muse as 16. Check the page for current numbers.' },
      { q: 'Does Loraloop check Google AI Overviews?', a: 'Not in the AI answer check, which covers Claude, ChatGPT, Grok, Muse and Gemini. If AI Overviews matter most to you, OtterlyAI lists them.' },
      { q: 'Can either tool make ChatGPT recommend my brand?', a: 'No. AI apps write a new answer each time, so no tool can promise a mention. Both show where you stand and which websites the answers use, so you know what to improve.' },
    ],
    blogSlug: 'best-aeo-tools-online-stores',
    updated: 'December 31, 2026',
    cta: 'See who AI apps name when shoppers ask. AI answer checks come with Pro, from $99 a month.',
  },
  {
    slug: 'loraloop-vs-profound',
    competitor: 'Profound',
    competitorUrl: 'https://www.tryprofound.com',
    title: 'Loraloop vs Profound',
    seoTitle: 'Loraloop vs Profound (2026): Small Team or Enterprise AEO?',
    description: 'Profound is an Enterprise platform for AI search. Loraloop is an AI marketing team for smaller brands. Compare AI apps, how often they check and who fits.',
    intro: 'Profound and Loraloop both work on how AI apps talk about your brand, for very different teams. Profound sells an Enterprise platform with daily tracking on up to 11 answer engines and agents for marketing work. Loraloop is for small teams: it checks five AI apps, drafts the fixes and does the rest of your marketing too.',
    verdict: 'Choose Profound if you are a large brand with people who work on AI search full time. Choose Loraloop if you are a store, start-up or agency that wants to start this week with a listed price.',
    table: {
      headers: ['Compared on', 'Profound', 'Loraloop'],
      rows: [
        ['What it is', 'An Enterprise platform for AI search', 'An AI marketing team that also checks AI answers'],
        ['AI apps it checks', 'Up to 11 answer engines, and ChatGPT Shopping', 'Claude, ChatGPT, Grok, Muse and Gemini'],
        ['Questions you can track', 'Set with their team; you can add, change or turn off questions', 'Up to eight, which you can change any time'],
        ['How often', 'Daily', 'When you ask, or once a week'],
        ['Help with fixes', 'Agents that run on credits', 'Sophie drafts short answers, FAQs and page changes for your approval'],
        ['Other marketing work', 'AI search and agents for marketing work', 'SEO, social posts, ads, email and creators, in one place'],
        ['Price (December 2026)', 'Custom; only an Enterprise plan was listed. See tryprofound.com/pricing', 'Part of Pro, from $99 a month. A check uses credits from your plan, shown before it starts'],
        ['Best for', 'Large brands with a search team', 'Small teams that want the check and the fixes in one place'],
      ],
    },
    chooseCompetitor: [
      'You need tracking for many products, markets or brands every day.',
      'You want to see how you appear in ChatGPT Shopping.',
      'You have a budget for an Enterprise contract and a team to use it.',
    ],
    chooseLoraloop: [
      'You want to see the price and sign up yourself.',
      'You want fixes, articles, posts, ads and email drafted by one team of agents.',
      'You run a Shopify, WooCommerce, BigCommerce or Wix store.',
      'You are happy with a weekly check on your eight most important questions.',
    ],
    faq: [
      { q: 'Is Loraloop a Profound alternative?', a: 'For small teams, yes. For a large brand that needs daily data on many questions, no: Profound tracks more engines, more often. Loraloop costs less to start and also does your other marketing work.' },
      { q: 'Does Profound have a plan for small teams?', a: 'When we checked its pricing page in December 2026, only an Enterprise plan with a custom price was listed. Check the page, because plans change.' },
      { q: 'Which one is better for an online store?', a: 'A small or medium store usually needs a few buying questions checked and its product pages improved, which is what Loraloop does. A large retailer with thousands of products will get more from Profound.' },
      { q: 'Can either tool make ChatGPT recommend my brand?', a: 'No. AI apps write a new answer each time, so no tool can promise a mention. Both show where you stand and which websites the answers use, so you know what to improve.' },
    ],
    blogSlug: 'best-aeo-tools-online-stores',
    updated: 'December 31, 2026',
    cta: 'See who AI apps name when shoppers ask. AI answer checks come with Pro, from $99 a month.',
  },
  {
    slug: 'loraloop-vs-ryze-ai',
    competitor: 'Ryze AI',
    competitorUrl: 'https://www.get-ryze.ai',
    title: 'Loraloop vs Ryze AI',
    seoTitle: 'Loraloop vs Ryze AI (2026): Which AI Marketer Fits You?',
    description: 'Ryze AI runs ads, SEO and websites. Loraloop adds social, email, AI answers and creators in one place. Compare channels, approvals and who each one suits.',
    intro: 'Ryze AI and Loraloop both do marketing work for you, let you choose what needs approval, and work inside Claude and ChatGPT. Ryze AI is strongest in paid ads and covers LinkedIn and Microsoft ads. Loraloop covers more kinds of marketing in one plan.',
    verdict: 'Choose Ryze AI if paid ads are most of the job, or you advertise on LinkedIn. Choose Loraloop if you want ads, SEO, AI answers, social posts, email and creators run together, with one approval list.',
    table: {
      headers: ['Compared on', 'Ryze AI', 'Loraloop'],
      rows: [
        ['What it is', 'An AI marketer for ads, SEO and websites', 'An AI marketing team for ads, SEO, AI answers, social, email and creators'],
        ['Ads', 'Google, Meta, TikTok, LinkedIn and Microsoft', 'Google, Meta and TikTok, checked daily (Pro and up)'],
        ['Approval', 'Approval controls on every change', 'Asks by default; you can let one channel run on its own inside your limits'],
        ['SEO and AI answers', 'Sold as separate SEO plans, with AI visibility tracking', 'Part of Pro: checks who Claude, ChatGPT, Grok, Muse and Gemini name, then drafts the fixes'],
        ['Social posts', 'Sold as a separate package', 'On every plan; 55+ social apps connect'],
        ['Email', 'Not listed in its plans', 'Campaigns and flows in Klaviyo or Mailchimp'],
        ['Creators', 'Not listed in its plans', 'Finds creators, checks their followers and drafts the brief; you contact and pay them'],
        ['Use it in Claude or ChatGPT', 'Yes, on every plan', 'Yes, and in Grok, Muse and Manus'],
        ['Price (December 2026)', 'See get-ryze.ai/pricing; paid ads has a free trial', 'From $39 a month; ads and SEO from $99. No free trial'],
        ['Best for', 'Teams that mainly need paid ads run, or LinkedIn ads', 'Stores and small teams that want all marketing in one place'],
      ],
    },
    chooseCompetitor: [
      'You need LinkedIn or Microsoft ads managed.',
      'Paid ads are the only job you want to hand over.',
      'You want a free trial first.',
      'You want backlinks or a website built as part of the service.',
    ],
    chooseLoraloop: [
      'You want social posts, email and ads planned together.',
      'You sell on Shopify, WooCommerce, BigCommerce or Wix.',
      'You want to know who AI apps recommend, and get the fixes drafted.',
      'You work with creators.',
    ],
    faq: [
      { q: 'Is Loraloop a Ryze AI alternative?', a: 'Yes, for Google, Meta and TikTok ads, SEO and AI answers. Loraloop also includes social posts, email and creators. If you need LinkedIn ads managed, Ryze AI lists them and Loraloop’s plans do not.' },
      { q: 'Can Loraloop run on its own?', a: 'By default nothing is published and no ad spend is added until you approve it. If you want less to approve, you can let one channel run on its own: posts on a social network, or campaigns, budgets and bids on one ad platform. Your spend limits still apply, and new ads still wait for your OK.' },
      { q: 'Does Loraloop manage Google Ads?', a: 'Yes. From the Pro plan, Loraloop checks your Google, Meta and TikTok ads every day, finds searches that waste money, suggests negative keywords, and drafts new ads and campaigns. It moves budgets within the limits you set, and asks before any change that adds spend unless you have let that platform run on its own.' },
      { q: 'Do both work with Claude and ChatGPT?', a: 'Yes. Both offer a connector, so you can ask about your ads and approve changes from the AI app you already use. Loraloop also works in Grok, Muse and Manus.' },
    ],
    blogSlug: 'best-ai-agents-meta-google-ads-ecommerce',
    updated: 'December 31, 2026',
    cta: 'Ads, SEO, social and email in one place, with your yes before it spends. Ads start on Pro, from $99 a month.',
  },
  {
    slug: 'loraloop-vs-madgicx',
    competitor: 'Madgicx',
    competitorUrl: 'https://madgicx.com',
    title: 'Loraloop vs Madgicx',
    seoTitle: 'Loraloop vs Madgicx (2026): Which Runs Your Meta Ads?',
    description: 'Madgicx gives media buyers rules and dashboards for Meta ads. Loraloop is an AI ads manager that asks for your approval. See which one fits your team.',
    intro: 'Both products promise to make Meta ads less manual, but they expect a different relationship with your account. Madgicx is a control panel for people who want to stay in the account with better tools. Loraloop is an AI ads manager that drafts, launches and optimizes for you, with every meaningful change waiting for your approval.',
    verdict: 'Choose Madgicx if you have a media buyer who enjoys configuring rules, auditing dashboards and acting on recommendations inside a Meta-centric platform. Choose Loraloop if you want out of the account: an agent that generates creatives and copy, drafts campaigns, proposes daily budget moves and reports in a morning briefing, while nothing publishes or spends without your sign-off by default. You can let one ad platform run on its own inside your spend limits.',
    table: {
      headers: ['Compared on', 'Madgicx', 'Loraloop'],
      rows: [
        ['What it is', 'All-in-one Meta ads optimization and analytics platform', 'Autonomous AI marketing platform with specialist agents'],
        ['Core job', 'Give media buyers automation, insights and reporting on top of Meta', 'Plan, create, launch and optimize marketing with human approval'],
        ['Creative generation', 'AI ad generator and creative insights features (check vendor)', 'Ads agent generates creatives and copy from a brand knowledge base'],
        ['Campaign management', 'User-configured automation rules plus AI recommendations and audience tools', 'Agent drafts campaigns, launches on approval, shifts budget to winners, pauses losers daily'],
        ['Channels', 'Meta-centric, with reporting across other sources (check vendor)', 'Meta Ads, Google Ads, TikTok ads optimization, social scheduling, SEO/GEO content, email via Mailchimp and Klaviyo'],
        ['Approval model', 'Rules and recommendations you set and apply', 'Asks by default; you can let one channel run on its own inside your limits'],
        ['Your own AI', 'Built-in AI features (check vendor)', 'Sign in with your Claude, ChatGPT or other AI plan, or add an API key (BYOK). Agent chat then uses 0 Loraloop credits'],
        ['Reporting', 'Dashboards and reporting features inside the platform', 'Daily morning briefing across channels with recommendations'],
        ['Multi-client work', 'Multiple ad accounts inside one login (check vendor)', 'One workspace per client: 3 on Starter, 5 on Pro, unlimited on Scale'],
        ['Pricing (as of December 2026)', 'See madgicx.com for current pricing', 'Starter from $39/mo (200 credits, social and email), Pro from $99/mo (700 credits, adds paid ads and SEO), Scale from $199/mo, Enterprise custom'],
        ['Best for', 'Hands-on media buyers and agencies wanting more control than Ads Manager', 'Founders and small agencies wanting execution with approvals'],
      ],
    },
    chooseCompetitor: [
      'You employ a media buyer who wants deeper automation rules and audits than Ads Manager offers.',
      'Meta is your only paid channel and you want everything in one Meta-focused dashboard.',
      'You prefer to configure thresholds yourself rather than approve an agent\'s proposals.',
    ],
    chooseLoraloop: [
      'Nobody on the team has time to open Ads Manager daily, and campaigns drift as a result.',
      'You need creative and copy produced, not just analyzed: a steady supply of tested ads.',
      'You run several brands or clients and want one workspace per brand with a morning briefing each.',
      'You want SEO/GEO content and social handled by the same system, not only ads.',
    ],
    faq: [
      { q: 'Can Loraloop run on its own?', a: 'By default nothing is published and no ad spend is added until you approve it. If you want less to approve, you can let one channel run on its own: posts on a social network, or campaigns, budgets and bids on one ad platform. Your spend limits still apply, and new ads still wait for your OK.' },
      { q: 'Is Loraloop a Madgicx alternative?', a: 'Partly. Both reduce manual work on Meta ads, but Madgicx is a platform a media buyer operates while Loraloop is an agent that operates the account for you with approvals. Teams with a buyer often keep a dashboard tool; teams without one usually want the agent.' },
      { q: 'Does Loraloop have automation rules like Madgicx?', a: 'Loraloop replaces hand-written rules with an agent that proposes changes daily, explains why, and applies them once you approve. Over time you can let routine budget shifts run without a prompt while new campaigns and larger moves still wait for you.' },
      { q: 'Which is better for agencies?', a: 'Agencies with experienced buyers who want control typically favour a dashboard-style tool. Agencies that want to serve more small accounts per buyer tend to prefer an agent with per-client workspaces and automated client-ready reporting. Many run both: a dashboard for large accounts, an agent for the long tail.' },
      { q: 'How much does Loraloop cost compared with Madgicx?', a: 'Loraloop starts at $39 per month on Starter, with social, email and 200 credits. Pro, from $99 per month for 700 credits, adds paid ads and SEO. Scale starts at $199 and Enterprise is custom. Madgicx pricing changes; check madgicx.com for current plans.' },
    ],
    blogSlug: 'loraloop-vs-madgicx',
    updated: 'December 31, 2026',
  },
  {
    slug: 'loraloop-vs-adcreative-ai',
    competitor: 'AdCreative.ai',
    competitorUrl: 'https://www.adcreative.ai',
    title: 'Loraloop vs AdCreative.ai',
    seoTitle: 'Loraloop vs AdCreative.ai (2026): Ads or Full Campaigns?',
    description: 'AdCreative.ai makes and scores many ad pictures. Loraloop makes ads and runs Meta and Google campaigns with your approval. See which one fits your team.',
    intro: 'AdCreative.ai and Loraloop both generate ad creative with AI, which is where the overlap ends. AdCreative.ai is a generation engine: feed it a product and get scored variants to launch yourself. Loraloop treats the creative as one step in a campaign its ads agent drafts, launches and optimizes, pausing for your approval before anything goes live.',
    verdict: 'Choose AdCreative.ai if you have a media buyer and your bottleneck is raw creative volume. Choose Loraloop if your bottleneck is everything after the asset: campaign setup, daily optimization, budget pacing and reporting, especially if no one owns the ad account day to day.',
    table: {
      headers: ['Compared on', 'AdCreative.ai', 'Loraloop'],
      rows: [
        ['What it is', 'AI ad creative generation platform', 'Autonomous AI marketing platform with specialist agents'],
        ['Core job', 'Produce and score many ad creatives and copy variants quickly', 'Plan, create, launch and optimize marketing with human approval'],
        ['Creative generation', 'Static image ads, text, product visuals and scoring from URL or uploaded assets', 'Ad creatives and copy generated by the ads agent from a brand knowledge base'],
        ['Campaign management', 'Not the focus; you launch in Ads Manager (check vendor for any integrations)', 'Campaign drafts, launch on approval, daily budget shifts and pausing of losers'],
        ['Channels', 'Creative output used across ad platforms', 'Meta Ads, Google Ads, TikTok ads optimization, social scheduling, SEO/GEO articles, email via Mailchimp and Klaviyo'],
        ['Approval model', 'You choose which generated assets to use', 'Nothing publishes or changes budget without sign-off; can be loosened over time'],
        ['Your own AI', 'Built-in AI, paid with the platform’s credits (check vendor)', 'Sign in with your Claude, ChatGPT or other AI plan, or add an API key (BYOK). Agent chat then uses 0 Loraloop credits'],
        ['Reporting', 'Creative scoring and insights (check vendor)', 'Daily morning briefing across channels with recommendations'],
        ['Pricing (as of December 2026)', 'See adcreative.ai for current pricing', 'Pro from $99/mo for 700 credits (a generated ad is estimated at 2 credits), Starter from $39/mo for social and email'],
        ['Best for', 'Teams with a media buyer who need creative volume', 'Founders and small agencies who need execution, not just assets'],
      ],
    },
    chooseCompetitor: [
      'You measure success in creatives produced per hour and already have someone to launch and manage them.',
      'You want high volumes of sized static variants for many placements and marketplaces.',
      'Your campaigns are already well run and only the creative pipeline is thin.',
    ],
    chooseLoraloop: [
      'The ad account is nobody\'s full-time job and optimization happens when someone remembers.',
      'You want creative, copy, campaign draft and daily optimization as one proposal to approve.',
      'You also need Google Ads, social content and SEO/GEO articles from the same brand knowledge base.',
    ],
    faq: [
      { q: 'Is Loraloop an AdCreative.ai alternative?', a: 'Only partly. Both generate ad creatives, but AdCreative.ai stops at the asset while Loraloop drafts the campaign, launches on approval and optimizes daily. If you need volume for an existing workflow, they are alternatives; if you need the workflow itself, they are not.' },
      { q: 'Can I use AdCreative.ai and Loraloop together?', a: 'Yes. Some agencies use a generator for high-volume static production feeding human buyers on large accounts, and an AI ads manager for smaller accounts nobody has time for. Loraloop can launch and optimize campaigns whatever produced the asset, once it is uploaded.' },
      { q: 'Does Loraloop score creatives like AdCreative.ai?', a: 'Loraloop judges creatives by live results rather than a pre-launch score: the ads agent reads performance daily, proposes shifting budget to winners and pausing losers, and feeds what won into the next batch of creatives.' },
      { q: 'How much does Loraloop cost?', a: 'Paid ads start on Pro at $99 per month for 700 credits, where a generated ad with creative, copy and campaign draft is estimated at 2 credits, with chat and ad spend separate. Starter is $39 per month for social posts and email, Scale starts at $199 for agencies, and Enterprise is custom. For AdCreative.ai pricing, check adcreative.ai.' },
    ],
    blogSlug: 'loraloop-vs-adcreative-ai',
    updated: 'December 29, 2026',
  },
];

const AEO_POST = 'best-aeo-tools-online-stores';

/** Comparisons to read next, the same kind of tool first. */
export function otherComparisons(current: Comparison): Comparison[] {
  const near = (c: Comparison) => Number((c.blogSlug === AEO_POST) === (current.blogSlug === AEO_POST));
  return comparisons.filter((c) => c !== current).sort((a, b) => near(b) - near(a));
}

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}
