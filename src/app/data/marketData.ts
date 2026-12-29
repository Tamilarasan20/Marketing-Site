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
