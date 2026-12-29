/**
 * The home page demo video (public/video/home.*). One source for the on-page modal, the
 * prerendered HTML, the VideoObject schema (with key moments), the video sitemap and llms.txt,
 * so search engines and AI answer engines all read the same facts.
 * Chapter times were read off the video frame by frame; update them if the video changes.
 * Agents in the video: Lora (marketing lead), Sam (ads), Clara (email), Sophie (GEO, AEO and SEO).
 */
export interface VideoChapter {
  /** Start, in seconds */
  start: number;
  title: string;
  text: string;
}

export const HOME_VIDEO = {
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

/** /demo, the page whose main content is this video. */
export const DEMO_PAGE = {
  path: "/demo",
  title: "AI Marketing Agent Demo: 86-Second Video",
  description: "Watch AI marketing agents work for an online store: find the best ad, move budget after a yes, plan social posts, win back Google rankings and draft a cart email.",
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
