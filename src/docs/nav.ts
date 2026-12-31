import type { MascotName } from "../app/components/site/ui";

export interface DocsGroup {
  title: string;
  /** The teammate whose colour marks the group. */
  who: MascotName;
  pages: string[];
}

export interface DocsTab {
  id: string;
  title: string;
  /** Written ahead of the release: the menu, the page and its Markdown copy all say "Coming soon". */
  soon?: boolean;
  groups: DocsGroup[];
}

/** The docs menu. Each name is a file in this folder and the address /docs/<name>. "" is the docs home. */
export const DOCS_TABS: DocsTab[] = [
  {
    id: "guide",
    title: "Guide",
    groups: [
      { title: "Start here", who: "lora", pages: ["quick-start", "how-it-works", "app-tour"] },
      { title: "Your AI team", who: "lora", pages: ["meet-the-team", "chat", "group-chats", "tasks", "approvals", "autopilot", "memory-and-skills"] },
      { title: "AI answers and SEO", who: "sophie", pages: ["ai-answers", "articles"] },
      { title: "Social", who: "buzz", pages: ["posts", "calendar", "comment-flows", "inspiration"] },
      { title: "Pictures and video", who: "mia", pages: ["pictures", "videos"] },
      { title: "Ads", who: "sam", pages: ["ads", "ad-budgets"] },
      { title: "Email", who: "elliot", pages: ["newsletters", "email-flows"] },
      { title: "Creators", who: "remy", pages: ["creators"] },
      { title: "Results", who: "nora", pages: ["dashboard", "reports"] },
      { title: "Your brand", who: "leo", pages: ["brand", "library"] },
      { title: "Repeating work", who: "buzz", pages: ["repeating-jobs", "proactivity"] },
      { title: "Apps and AI", who: "sophie", pages: ["apps", "your-own-ai"] },
      { title: "Plan and settings", who: "nora", pages: ["plans-and-credits", "settings", "privacy"] },
      { title: "Help", who: "remy", pages: ["fix-a-problem", "words"] },
    ],
  },
  {
    id: "examples",
    title: "Examples",
    groups: [
      { title: "Copy a job", who: "mia", pages: ["examples"] },
      { title: "By kind of work", who: "lora", pages: ["for-online-stores", "for-creators", "for-agencies", "for-software", "for-local-business"] },
    ],
  },
  {
    id: "teams",
    title: "Teams",
    groups: [{ title: "Teams and brands", who: "sam", pages: ["teams", "roles", "brands"] }],
  },
  {
    id: "self-host",
    title: "Self-host",
    soon: true,
    groups: [{ title: "Self-host", who: "leo", pages: ["self-host", "self-host-needs", "self-host-setup", "self-host-access", "self-host-care", "self-host-security"] }],
  },
  {
    id: "developers",
    title: "Developers",
    groups: [{ title: "Developers", who: "leo", pages: ["developers", "connect-ai-apps", "mcp", "own-tools", "docs-for-ai"] }],
  },
];
