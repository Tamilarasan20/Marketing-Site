/** Texts of /compare, for the React page and the prerendered one. `compare` lists slugs of comparisons.ts, `posts` blog slugs. */
export const COMPARE_HUB = {
  title: 'Compare AI Marketing Tools: AEO, Social, Ads',
  description: 'Compare Loraloop with AEO tools, AI marketing teams, social schedulers and ads tools. See what each one does well, and when another tool fits you better.',
  h1: 'Compare AI marketing tools',
  lead: 'Start with the job you need done. Each comparison says where the other tool is the better choice, and links to its own site for current prices.',
  quickTitle: 'Which kind of tool do you need?',
  quick: 'Pick an AEO tool if you only want to track your brand in AI answers. Pick a scheduler if you already write your posts. Pick an ads tool if a media buyer runs your account. Pick an AI marketing team, such as Loraloop, if you want one place to plan, write and check AI answers, SEO, social, ads and email.',
  tableHeaders: ['What you need', 'Kind of tool', 'Examples', 'Where Loraloop fits'],
  tableRows: [
    ['Track your brand in AI answers every day', 'AEO tool', 'Peec AI, OtterlyAI, Profound', 'Checks up to eight questions in five AI tools, on request or weekly, then drafts the fixes'],
    ['Publish posts you already wrote', 'Social scheduler', 'Buffer, Hootsuite, Postiz', 'Plans and writes the posts too, for 55+ social apps'],
    ['Rules and dashboards for a media buyer', 'Ads tool', 'Madgicx, Birch, Optmyzr', 'Checks Google, Meta and TikTok ads daily. Asks before it adds spend, unless you let a platform run inside your limits'],
    ['Many ad pictures, quickly', 'Ad creative tool', 'AdCreative.ai', 'Makes the ad, the text and the campaign draft together'],
    ['Marketing done without a big team', 'AI marketing team', 'Sintra, Enrich Labs, Blaze', 'AI answers, SEO, social, ads, email and creators in one place'],
  ],
  groups: [
    {
      id: 'aeo', title: 'AI answers and SEO', note: 'Tools that show if ChatGPT, Claude or Gemini name your brand.',
      compare: ['loraloop-vs-peec-ai', 'loraloop-vs-otterly-ai', 'loraloop-vs-profound'],
      posts: ['best-aeo-tools-online-stores', 'aeo-vs-seo-vs-geo-2026', 'ai-seo-tools-vs-ai-seo-agents-what-is-the-difference'],
    },
    {
      id: 'teams', title: 'AI marketing teams', note: 'Products that plan and do marketing work across channels.',
      compare: [],
      posts: ['loraloop-vs-sintra-ai', 'loraloop-vs-enrich-labs', 'loraloop-vs-blaze-ai', 'sintra-ai-alternatives-2026', 'enrich-labs-alternatives-2026', 'blaze-ai-alternatives-2026', 'relevance-ai-alternatives-2026', 'best-ai-marketing-tools-small-business-2026'],
    },
    {
      id: 'social', title: 'Social media', note: 'Schedulers, and tools that also write the posts.',
      compare: [],
      posts: ['loraloop-vs-buffer', 'loraloop-vs-hootsuite-2026', 'loraloop-vs-postiz', 'loraloop-vs-post-bridge', 'best-postiz-alternatives', 'ai-marketing-agent-vs-social-media-scheduler'],
    },
    {
      id: 'ads', title: 'Ads', note: 'Tools for Meta and Google ads, from pictures to daily checks.',
      compare: ['loraloop-vs-ryze-ai', 'loraloop-vs-madgicx', 'loraloop-vs-adcreative-ai'],
      posts: ['best-ai-agents-meta-google-ads-ecommerce', 'best-ai-tools-for-meta-ads-2026', 'best-ai-for-google-ads-2026', 'best-ad-creative-testing-tools-dtc', 'best-competitor-ad-monitoring-tools-2026'],
    },
    {
      id: 'people', title: 'Agency, hire or AI', note: 'What each choice costs and what you still do yourself.',
      compare: [],
      posts: ['ai-marketing-agency-vs-ai-marketing-platform', 'ai-marketing-employee-vs-hiring-marketer-cost', 'ai-marketing-assistant-vs-ai-marketing-agent', 'chatgpt-plus-vs-ai-marketing-platform-what-is-better-for-small-teams'],
    },
  ],
  faq: [
    { q: 'What is the best AI marketing tool for a small team?', a: 'It depends on the job. For tracking AI answers only, choose an AEO tool. For publishing posts you already write, choose a scheduler. If nobody on the team has time to plan and write, choose an AI marketing team such as Loraloop, Sintra or Enrich Labs. Try one job for two weeks before you move everything.' },
    { q: 'What is Loraloop best at?', a: 'Doing several marketing jobs together: AI answers, SEO, social posts, ads, email and creator campaigns, with shared knowledge about your brand. Everything waits for your approval by default.' },
    { q: 'Can Loraloop run on its own?', a: 'By default nothing is published and no ad spend is added until you approve it. If you want less to approve, you can let one channel run on its own: posts on a social network, or campaigns, budgets and bids on one ad platform. Your spend limits still apply, and new ads still wait for your OK.' },
    { q: 'Does Loraloop manage Google Ads?', a: 'Yes. From the Pro plan, Loraloop checks your Google, Meta and TikTok ads every day, finds searches that waste money, suggests negative keywords, and drafts new ads and campaigns. It moves budgets within the limits you set, and asks before any change that adds spend unless you have let that platform run on its own.' },
    { q: 'When is Loraloop not the right choice?', a: 'If you need daily tracking of hundreds of questions in AI answers, a dedicated AEO tool fits better. If you want a free plan or a free trial, Loraloop has neither. If you have a media buyer who likes to write their own rules, a rules tool gives more control.' },
    { q: 'How do you compare the tools?', a: 'We read each vendor’s own website and help pages and note the date on the page. Loraloop is our product, so we also say where another tool is the better choice. Prices change often, so check the vendor’s page before you buy.' },
    { q: 'How much does Loraloop cost?', a: 'Starter is $39 a month for social posts and email. Pro starts at $99 and adds ads, SEO and AI answer checks. Scale starts at $199 for agencies and several brands. Paying yearly is 25% cheaper.' },
  ],
};
