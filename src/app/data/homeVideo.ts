/**
 * The demo video (public/video/home.*) and the AI agents video (public/video/team.*). One source for the on-page modal, the
 * prerendered HTML, the VideoObject schema (with key moments), the video sitemap and llms.txt,
 * so search engines and AI answer engines all read the same facts.
 * The agents video is made in video/src/home-demo.tsx; its scene times are the chapter times here.
 * Agents in the videos: Lora (marketing lead), Sophie (AI answers and SEO), Buzz (social), Sam (ads), Remy (creators), Elliot (email).
 */
export interface VideoChapter {
  /** Start, in seconds */
  start: number;
  title: string;
  text: string;
}

export const HOME_VIDEO = {
  file: "home",
  name: "Lora, your AI marketing agent: a Loraloop product demo",
  title: "Lora, your AI marketing agent",
  description:
    "See Loraloop's AI marketing team at work: it spots the ad beating the rest and asks before moving budget, plans and schedules social posts, drafts a cart-recovery email, and rewrites a page that slipped on Google so it ranks again and gets quoted in AI answers from ChatGPT, Claude, Grok, Perplexity and Google AI search (GEO, AEO and SEO). Nothing goes live until you approve it.",
  summary:
    "Lora and her team find the ad beating the rest and ask before moving budget, schedule your social posts, win back Google rankings and AI answers, and draft a cart-recovery email. Nothing goes live until you approve it.",
  tags: ["Product demo", "1:26", "Ads · Social · GEO · AEO · SEO · Email"],
  keywords: [
    "AI marketing agent",
    "AI marketing team",
    "Meta ads optimization",
    "Google Ads budget",
    "social media scheduling",
    "abandoned cart email",
    "SEO",
    "AEO",
    "answer engine optimization",
    "GEO",
    "generative engine optimization",
    "AI search visibility",
    "get cited by ChatGPT",
    "Loraloop MCP",
  ],
  duration: "PT1M26S",
  durationSeconds: 86,
  uploadDate: "2026-12-04",
  width: 1280,
  height: 720,
  chapters: [
    {
      start: 0,
      title: "Meet Lora, your AI marketing agent",
      text: "Loraloop introduces Lora, an AI marketing agent who leads a team of specialist agents: Sam for ads, Sophie for GEO, AEO and SEO, and Clara for email.",
    },
    {
      start: 8,
      title: "Find the ad that is wasting money",
      text: 'The owner types "My ads are burning money" and asks to fix the Black Friday ads. Sam, the ads agent, reads the ad account across Meta, Facebook and YouTube and finds one UGC video beating the rest 3 to 1: a 3.4x return on ad spend at $9.20 per order, on only 25% of the budget.',
    },
    {
      start: 24,
      title: "Move budget, only after you approve",
      text: "Sam builds a budget plan: raise the UGC video from $320 to $560 a day, cut the static carousel from $320 to $80, lift search from $120 to $160, and pause the unboxing clip and pre-roll. Daily spend stays at $640. Nothing moves until the owner taps Approve.",
    },
    {
      start: 32,
      title: "Plan and schedule social posts",
      text: 'Lora adjusts the content plan after seeing that how-to reels get 3x more saves, asks "Should I post 3 more this week?", writes the captions and hashtags, and schedules an Instagram reel for Friday at 9:00 AM, shared to TikTok and Facebook.',
    },
    {
      start: 50,
      title: "Recover abandoned carts by email",
      text: 'Clara, the email agent, sees that 312 people left a Cold Brew Kit in their cart. She drafts "You left something brewing" with 20% off until Monday and asks before sending it to all 312.',
    },
    {
      start: 60,
      title: "Win back Google and AI answers (GEO, AEO, SEO)",
      text: 'Sophie, the GEO, AEO and SEO agent, spots that the page dropped to #9 on Google for "cold brew kit", rewrites it so Google and AI search can quote it, and it climbs back to #3 on Google and gets quoted by ChatGPT.',
    },
    {
      start: 70,
      title: "Use Lora inside Claude, ChatGPT and more",
      text: 'With the Loraloop MCP, the owner asks Claude to "Ask Lora to launch my Black Friday sale". Lora plans and schedules it: 12 posts, 3 emails and 1 ad. Loraloop also works in ChatGPT, Grok and Muse.',
    },
  ] as VideoChapter[],
};

/** The AI agents video (public/video/team.*), on the home page and /solution. */
export const TEAM_VIDEO = {
  file: "team",
  name: "Loraloop AI agents: one marketing to-do list, six yeses",
  title: "One to-do list, six yeses",
  description:
    "A coffee brand owner hands a marketing to-do list to Loraloop's AI team and says yes six times. The team checks if Claude, ChatGPT, Gemini and Grok name the brand and writes the missing page (AEO and GEO), fixes a page that dropped on Google (SEO), plans a week of social posts, stops wasted ad spend, checks creators for fake followers and emails left carts. It also works inside Claude, ChatGPT, Grok and Muse, and nothing goes live until you say yes.",
  summary:
    "One marketing to-do list, six yeses. Be the answer when buyers ask AI, win back lost Google clicks, plan a week of posts, waste less on ads, skip fake followers and bring back buyers who left.",
  tags: ["AI agents", "1:10", "AI answers · SEO · Social · Ads · Creators · Email"],
  keywords: [
    "AEO",
    "answer engine optimization",
    "GEO",
    "generative engine optimization",
    "AI search visibility",
    "get cited by ChatGPT",
    "SEO",
    "AI marketing agent",
    "AI marketing team",
    "social media scheduling",
    "Meta ads optimization",
    "wasted ad spend",
    "creator marketing",
    "fake follower check",
    "abandoned cart email",
    "Claude marketing",
  ],
  duration: "PT1M10S",
  durationSeconds: 70,
  uploadDate: "2026-12-31",
  width: 1280,
  height: 720,
  chapters: [
    {
      start: 0,
      title: "Your marketing list: still not done",
      text: "A coffee brand owner has six things on the list: get ChatGPT to mention them, fix a drop on Google, post something, stop wasting ad money, find creators worth paying and win back left carts. Lora, the AI marketing lead, takes the list to the team.",
    },
    {
      start: 5,
      title: "Be the answer when buyers ask AI",
      text: "Sophie asks Claude, ChatGPT, Gemini and Grok what buyers ask, and counts the answers that name the brand. In this example ChatGPT never does. She writes the page AI is missing, on how to clean a cold brew kit, and publishes it after a yes.",
    },
    {
      start: 13,
      title: "Win back lost clicks on Google",
      text: "The page for “cold brew kit” fell from 4th to 9th. Sophie puts the answer in the first line, so Google and AI tools can quote it, and asks before publishing. In the example it climbs to 3rd.",
    },
    {
      start: 21,
      title: "Plan a week of social posts with one yes",
      text: "Nobody has posted in weeks. Buzz writes posts for Instagram, TikTok and LinkedIn, and schedules all three after one yes.",
    },
    {
      start: 30,
      title: "Same ad budget, less waste",
      text: "Sam finds a discount banner that gets few clicks for $40 a day and a taste test video that sells best on $25 a day, and asks to move $25 a day to the winner. The total stays the same.",
    },
    {
      start: 38,
      title: "Pay for real fans, not fake ones",
      text: "Remy checks how many followers are real: 91% and 94% for two small creators, 58% for a big one. The two with real fans are saved.",
    },
    {
      start: 46,
      title: "Bring back buyers who left",
      text: "38 people left a cold brew kit in their cart. Elliot writes the email and sends it after a yes.",
    },
    {
      start: 55,
      title: "You said yes six times. Your team did the rest.",
      text: "The path between the six teammates closes into a loop: AI answers, Google, social posts, ads, creators and email, all done.",
    },
    {
      start: 60,
      title: "Use your marketing team inside Claude or ChatGPT",
      text: "Loraloop works inside Claude, ChatGPT, Grok and Muse. Ask Lora to plan a spring launch and get 12 posts, 3 emails and 1 ad ready to check. Nothing goes live until you say yes.",
    },
  ] as VideoChapter[],
};

/** /demo, the page whose main content is this video. */
export const DEMO_PAGE = {
  path: "/demo",
  title: "AI Marketing Agent Demo: 86-Second Video",
  description: "Watch AI marketing agents work for an online store: find the best ad, plan social posts, win back Google rankings and draft a cart email. You approve each step.",
  h1Lead: "An AI marketing team",
  h1Rest: "at work, in 86 seconds.",
  lead: "Watch AI agents run a coffee store’s ads, social posts, search and email. The numbers in the video are examples.",
  links: [
    { href: "/for-ecommerce", label: "Online stores", note: "Shopify, WooCommerce, BigCommerce and Wix" },
    { href: "/for-agencies", label: "Agencies", note: "One workspace for each client" },
    { href: "/for-media-buyers", label: "Media buyers", note: "Meta and Google ads checked every day" },
    { href: "/integrations", label: "Your own AI", note: "Use it in Claude, ChatGPT or Muse" },
  ],
};

/** "1:05" from 65 */
export const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
