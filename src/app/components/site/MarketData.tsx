import { Heading, Kicker, Section } from "./ui";

interface Group {
  name: string;
  size: string;
  ask: string;
  /** [logo in public/home-2/logos, name, what you can look up] */
  items: [string, string, string][];
}

/** Platforms and sizes from the live catalog, 12 December 2026. */
const GROUPS: Group[] = [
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

/** What the product can look up: one row per kind of data, each opening with a question people ask. */
export function MarketData() {
  return (
    <Section id="data" tone="mist" aria-labelledby="data-heading">
      <Kicker>What your AI can look up</Kicker>
      <Heading id="data-heading" className="mt-4 max-w-[820px]" lead="The whole market," rest="through one connection." />
      <ul className="mi-data mt-10 md:mt-12">
        {GROUPS.map((g) => (
          <li key={g.name}>
            <div className="mi-group">
              <h3>{g.name}</h3>
              <p className="mi-size">{g.size}</p>
              <p className="mi-example">“{g.ask}”</p>
            </div>
            <ul>
              {g.items.map(([logo, name, what]) => (
                <li key={name}>
                  <span className="mi-tile"><img src={`/home-2/logos/${logo}.svg`} alt="" width={24} height={24} loading="lazy" /></span>
                  <span><b>{name}</b><small>{what}</small></span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[15px] text-[var(--lx-slate)]">Plus Reddit, Facebook, Threads, Amazon, TikTok Shop and 80+ more.</p>
    </Section>
  );
}
