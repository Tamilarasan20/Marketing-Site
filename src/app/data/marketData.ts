/** What Market Intelligence can look up. Read by components/site/MarketData.tsx and pageMeta.ts. */
export interface MarketGroup {
  name: string;
  size: string;
  ask: string;
  /** [logo in public/home-2/logos, name, what you can look up] */
  items: [string, string, string][];
}

/** Platforms and sizes from the live catalog, 12 December 2026. */
export const MARKET_GROUPS: MarketGroup[] = [
  {
    name: "AEO, SEO", size: "13 platforms", ask: "Does AI recommend us?",
    items: [["ai-search", "AI answers", "Who gets mentioned"], ["google", "Google", "Rankings, keyword volume"], ["web", "Any website", "Pages, backlinks"], ["search-console", "Search Console", "Your clicks and searches"], ["bing", "Bing", "Rankings, results"]],
  },
  {
    name: "Social", size: "34 platforms", ask: "Which hooks are working this week?",
    items: [["tiktok", "TikTok", "Videos, comments, hashtags"], ["instagram", "Instagram", "Reels, posts, comments"], ["youtube", "YouTube", "Videos, captions, comments"], ["x", "X", "Posts, profiles, search"], ["linkedin", "LinkedIn", "People, posts, companies"]],
  },
  {
    name: "Ads", size: "12 platforms", ask: "Which ads do competitors keep running?",
    items: [["meta-ads", "Meta Ads", "Live ads, your results"], ["tiktok-ads", "TikTok Ads", "Live ads, your results"], ["google-ads", "Google Ads", "Your campaigns, budgets"], ["pinterest-ads", "Pinterest Ads", "Your campaigns, results"], ["microsoft-ads", "Microsoft Ads", "Your campaigns, spend"]],
  },
  {
    name: "Reviews and apps", size: "12 platforms", ask: "What do people complain about?",
    items: [["trustpilot", "Trustpilot", "Company reviews"], ["app-store", "App Store", "Reviews, rankings"], ["google-play", "Google Play", "Reviews, rankings"], ["yelp", "Yelp", "Local business reviews"], ["tripadvisor", "Tripadvisor", "Hotels, restaurants"]],
  },
  {
    name: "People and companies", size: "79 data providers", ask: "Who should we work with next?",
    items: [["people", "People", "Roles, work emails"], ["companies", "Companies", "Size, funding, tech"], ["creators", "Creators", "Audience, contacts"], ["jobs", "Jobs", "Open roles, salaries"], ["crunchbase", "Crunchbase", "Company profiles"]],
  },
];

export const MARKET_LINKS = [
  { href: '/aeo', label: 'Check your brand in AI answers' },
  { href: '/ai-ads-manager', label: 'Turn competitor ads into your own' },
  { href: '/ai-seo-geo-strategist', label: 'Write for the searches you can win' },
  { href: '/creators', label: 'Creator campaigns' },
  { href: '/lora', label: 'Lora, the AI marketer' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/docs/mcp', label: 'MCP connector documentation' },
];

export const MARKET_FAQ = [
  { q: "What is market intelligence?", a: "It is what you learn about your market from outside your own business: what buyers search for, what AI apps recommend, which ads competitors run, what reviews complain about and which creators people follow. It helps you decide what to make, say and spend." },
  { q: "Which AI apps can I use it in?", a: "Claude, ChatGPT, Grok, Muse, Manus and other AI apps that accept a connector. You connect Loraloop once, sign in and ask in your own words. It also works inside Loraloop, where Lora can use the answer to draft posts, ads or articles." },
  { q: "What does a lookup cost?", a: "Most lookups cost 1 credit, and failed ones are free. Credits come with your Loraloop plan, from $39 a month. One credit is about $0.20 on Starter, $0.14 on Pro and $0.10 on Scale." },
  { q: "Can I see which ads my competitors are running?", a: "Yes. You can look up live ads on Meta and TikTok and see which ones a competitor keeps running. An ad that stays live for weeks is often one that works, though only the advertiser knows its real results." },
  { q: "Can I check if AI recommends my brand?", a: "Yes. Ask who gets mentioned when buyers ask AI about your kind of product. You see which brands are named, so you know where you are missing." },
];
