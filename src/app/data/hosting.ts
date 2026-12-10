/**
 * Copy for the desktop download and hosting pages: titles, H1s, answer blocks and FAQs.
 * pageMeta.ts reuses these so the prerendered HTML matches the React page.
 * Plans and prices are NOT here: hosting links to the plans the site already sells on
 * /pricing (PricingSection). Download links live in desktopDownloads.ts.
 */
import { DESKTOP_RELEASES } from "./desktopDownloads";

export type Faq = { q: string; a: string };

/** The site's existing plans page. Hosting and Buy links go here. */
export const PRICING_PATH = "/pricing";

// ── Download ────────────────────────────────────────────────────────────────
export const DOWNLOAD_PATH = "/download";
export const DOWNLOAD_TITLE = "Download the Loraloop Desktop App";
export const DOWNLOAD_H1 = "Loraloop for your desktop";
export const DOWNLOAD_LEAD =
  "Run your AI marketing team on your own Mac, Windows or Linux computer. Your team works in its own window, and nothing goes out without your approval.";
export const DOWNLOAD_DESCRIPTION =
  "Download the Loraloop desktop app for macOS, Windows and Linux. Run your AI marketing team on your own computer, or connect it to a hosted Loraloop server.";
export const DOWNLOAD_ANSWER =
  "The Loraloop desktop app runs your AI marketing team on your own computer. It is made for macOS (Apple silicon and Intel), Windows 10 and 11, and 64-bit Linux as an AppImage or .deb. It can also connect to a hosted Loraloop server that keeps working while your computer is off.";

export const DOWNLOAD_FAQ: Faq[] = [
  DESKTOP_RELEASES.available
    ? { q: "Is the desktop app free to download?", a: "Yes. Download it for your computer, sign in with your Loraloop account, and pick how you want to run it." }
    : { q: "Is the desktop app ready?", a: "Not yet. It is in private testing. Leave your email on this page and we will tell you when it ships. You can use Loraloop in your browser today." },
  { q: "Which computers does it run on?", a: "macOS 12 or later on Apple silicon or Intel, Windows 10 or 11 (64-bit), and 64-bit Linux. On Linux, use the AppImage on most distributions or the .deb on Ubuntu and Debian." },
  { q: "Do I need the desktop app to use Loraloop?", a: "No. Loraloop works in your browser. The desktop app is for people who want the team to run on their own computer, or who want a separate window for their hosted workspace." },
  { q: "Can I use the desktop app with hosted Loraloop?", a: "Yes. Sign in and open your hosted workspace. The work runs on your Loraloop server, so it keeps going after you close the app." },
];

// ── Hosting ─────────────────────────────────────────────────────────────────
export const HOSTING_PATH = "/hosting";
export const HOSTING_TITLE = "Hosted Loraloop: Your Own Server, Run by Us";
export const HOSTING_H1 = "Your own Loraloop server, run by us";
export const HOSTING_LEAD =
  "Every hosted workspace gets a private server. Your AI marketing team keeps working when your laptop is closed: schedules run, ads get checked and reports are ready in the morning.";
export const HOSTING_DESCRIPTION =
  "Hosted Loraloop gives each workspace its own private server, always running and updated for you. Compare hosted with running Loraloop on your own computer.";
export const HOSTING_ANSWER =
  "Hosted Loraloop is a private server we run for your workspace. Only your workspace runs on it, it keeps working while your computer is off, and we keep it up to date. It comes with the Loraloop plans on our pricing page. You can also run Loraloop yourself on your own computer with the desktop app.";

export const HOSTING_FAQ: Faq[] = [
  { q: "What is hosted Loraloop?", a: "A private server we run for your workspace. Your AI marketing team lives there, so it can work around the clock without your computer being on." },
  { q: "Is my server shared with other customers?", a: "No. Each workspace gets its own server. No other customer's work runs on it." },
  { q: "What happens when my computer is off?", a: "Nothing stops. Scheduled posts go out, ad accounts get checked and reports wait for you. Anything that needs your approval waits in your inbox." },
  { q: "How much does it cost?", a: "Hosting comes with the Loraloop plans on the pricing page. Pick a plan there." },
  { q: "Can I start on my own computer and move to hosted later?", a: "Yes. Start with the desktop app and pick a plan when you want the team running all the time. Contact us if you want help moving your workspace." },
];
