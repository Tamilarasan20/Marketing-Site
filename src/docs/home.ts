import type { MascotName } from "../app/components/site/ui";

/** The docs home at /docs. The page (DocsHome.tsx) and its Markdown copy (prerender.mjs) share these words. */
export const DOCS_HOME = {
  path: "/docs",
  title: "Loraloop Docs: How to Use Your AI Marketing Team",
  description: "Learn Loraloop step by step: AI answers and SEO, social posts, ads, email, creators, approvals, plans, and how to connect Claude or ChatGPT.",
  h1: "Get your AI marketing team to work",
  lead: "Say what you want in normal words. Your team writes, plans and checks. Nothing goes out until you say yes.",
};

export const DOCS_START = [
  { title: "Set up your brand", text: "Give Loraloop your website. It reads it and learns what you sell and how you sound.", href: "/docs/quick-start" },
  { title: "Ask for one thing", text: "A post, an article or an ad. Lora passes the job to the right teammate.", href: "/docs/chat" },
  { title: "Check it and say yes", text: "You see the finished work first. Change it, approve it or say no.", href: "/docs/approvals" },
];

export const DOCS_JOBS: { who: string; text: string; href: string; more: string }[] = [
  { who: "Sophie", text: "Check if AI apps name us when people ask for what we sell. Show me who they name instead, and what to fix first.", href: "/docs/ai-answers", more: "How AI answers work" },
  { who: "Buzz", text: "Plan three posts for next week about our best seller. Show me each one before you schedule it.", href: "/docs/posts", more: "How posts work" },
  { who: "Sam", text: "Look at our ads from the last 7 days. Which ones waste money? Suggest one change and wait for my OK.", href: "/docs/ads", more: "How ads work" },
];

export const DOCS_TOPICS: { title: string; text: string; href: string; who: MascotName }[] = [
  { title: "AI answers and SEO", text: "Get named by ChatGPT, Claude and Gemini, and found on Google.", href: "/docs/ai-answers", who: "sophie" },
  { title: "Social posts", text: "Write, schedule and publish from one calendar.", href: "/docs/posts", who: "buzz" },
  { title: "Ads", text: "Find waste and test new ads on Google and Meta.", href: "/docs/ads", who: "sam" },
  { title: "Email", text: "Newsletters and emails that send themselves.", href: "/docs/newsletters", who: "elliot" },
  { title: "Creators", text: "Find creators, check their followers and ask for prices.", href: "/docs/creators", who: "remy" },
  { title: "Pictures and video", text: "Make both from a short description.", href: "/docs/pictures", who: "mia" },
  { title: "Results", text: "Sales, ads and visits on one page, in plain words.", href: "/docs/dashboard", who: "nora" },
  { title: "Your brand", text: "What your team knows about you, and how to change it.", href: "/docs/brand", who: "leo" },
  { title: "Approvals", text: "Decide what waits for you and what can run alone.", href: "/docs/approvals", who: "lora" },
];

/** These five names are also old section links (/docs#setup …) that other sites and app listings point to. */
export const DOCS_DEVELOPERS = [
  { id: "setup", title: "Connect Claude or ChatGPT", text: "Use Loraloop inside the AI app you already have.", href: "/docs/connect-ai-apps" },
  { id: "authentication", title: "Sign-in and scopes", text: "How the MCP connector signs people in with OAuth 2.1.", href: "/docs/mcp#authentication" },
  { id: "tools", title: "Tools", text: "What an AI app can read and change through Loraloop.", href: "/docs/mcp#tools" },
  { id: "data", title: "Data handling", text: "What is stored, where, and for how long.", href: "/docs/mcp#data" },
  { id: "brand-assets", title: "Brand assets", text: "The Loraloop logo, colours and name.", href: "/docs/mcp#brand-assets" },
];
