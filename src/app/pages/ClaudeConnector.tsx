const MCP_URL = "https://mcp.loraloop.com/api/mcp";

const h2 = "font-['Satoshi',sans-serif] font-bold text-[#101828] text-2xl leading-8";
const body = "flex flex-col gap-3 font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7";
const strong = "text-[#101828] font-['Satoshi',sans-serif] font-bold";
const code = "font-mono text-[14px] bg-[#f3f4f6] text-[#101828] px-1.5 py-0.5 rounded";
const link = "text-[#14A148] hover:underline";

const readTools: [string, string][] = [
  ["get_today", "Today's command-center snapshot: business metrics, what the AI team did in the last 24 hours, and what needs your decision."],
  ["get_daily_ads_report", "Combined daily Google, Meta and TikTok ads report: spend, results per platform, pacing and pending approvals."],
  ["list_google_ads_campaigns", "Live Google Ads campaigns, optionally with cost, clicks, impressions and conversions."],
  ["list_meta_campaigns", "Meta campaigns with status, objective, budget and last-30-day performance."],
  ["get_performance_overview", "Published-post performance: impressions, reach, engagement and a 30-day trend."],
  ["list_decisions", "Your approval inbox: pending, resolved and auto-executed decisions."],
  ["list_content / list_scheduled_posts", "Your content library and scheduled posts."],
  ["search_brand_knowledge / search / fetch", "Search your brand knowledge base and content library, and read a full document."],
  ["get_chat_task", "The current task in a Lora conversation: steps, status, artifacts and blockers."],
  ["list_workspaces / get_active_workspace", "See your brands (workspaces) and which one the conversation is using."],
  ["find_tools / call_tool", "Find and run Loraloop's additional read-only tools."],
];

const writeTools: [string, string][] = [
  ["select_workspace", "Choose which brand the conversation works on."],
  ["create_content", "Create a post as a draft, schedule it, or publish it now. Claude asks you which first."],
  ["schedule_post", "Schedule an approved post on a connected account."],
  ["upload_media", "Save an image or video you made in Claude to your Loraloop media library."],
  ["decide_card_approval", "Approve or reject a waiting decision. Approving always shows you a confirmation prompt first."],
  ["run_chat_turn", "Send a message to Lora and get back the full turn: reply, drafts, reports and task status."],
  ["change_tool", "Run one of Loraloop's additional tools that makes a change (create, update, pause, resume, send or delete), only when you ask."],
];

const examples = [
  "What needs my approval in Loraloop today?",
  "Show yesterday's ads report across Google and Meta. Where is spend wasted?",
  "List my Meta campaigns with ROAS for the last 30 days.",
  "Write three Instagram captions for our winter sale using our brand voice, and save them as drafts.",
  "Ask Lora to plan next week's social posts.",
];

function ToolTable({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="flex flex-col gap-2">
      {rows.map(([name, desc]) => (
        <li key={name}>
          <span className={code}>{name}</span> — {desc}
        </li>
      ))}
    </ul>
  );
}

export default function ClaudeConnector() {
  return (
    <div className="pt-20 md:pt-32 pb-20 px-4">
      <div className="max-w-[860px] px-4 md:px-8 mx-auto">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h1 className="font-['Satoshi',sans-serif] font-bold leading-tight text-[#101828] text-4xl md:text-5xl tracking-[-1.2px]">
              Connect Loraloop to Claude
            </h1>
            <p className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7">
              The Loraloop connector brings your AI marketing team into Claude. Check your ads, review what Lora did today, approve or reject decisions, and draft, schedule or publish posts, all from a Claude conversation. It works with the brand, ad accounts and social accounts already connected to your Loraloop workspace.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Always up-to-date data</p>
            <div className={body}>
              <ul className="list-disc pl-6 flex flex-col gap-1">
                <li><span className={strong}>6 live platforms:</span> Google Ads, Meta, TikTok, LinkedIn, Google Analytics and Search Console, read live, not from stale exports.</li>
                <li><span className={strong}>3,000+ app connections:</span> connect your CRM, store, email, sheets, support desk and more inside Loraloop, and Lora reads their latest data and acts in them from the same Claude chat.</li>
                <li><span className={strong}>Market data from 100+ platforms, built in:</span> keywords, search volume, rankings, backlinks, AI visibility, live search results, competitor ads, public social posts (LinkedIn, X, YouTube, Instagram, TikTok, Reddit), reviews and company signals. No Semrush, Ahrefs or scraper subscriptions needed. Figures about other domains are public estimates and are labeled that way.</li>
                <li><span className={strong}>Every 15 minutes:</span> Lora checks your ad accounts, so the daily report and approvals reflect what is happening now.</li>
                <li><span className={strong}>1 question to refresh:</span> ask “what changed since yesterday?” any time to get the newest figures.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Before you connect</p>
            <div className={body}>
              <ul className="list-disc pl-6 flex flex-col gap-1">
                <li>You need a Loraloop account. <a href="https://loraloop.com/pricing" className={link}>See plans</a>.</li>
                <li>Connect the ad, analytics and social accounts you want Claude to use inside Loraloop first.</li>
                <li>The connector signs in with OAuth. You never paste an API key or password into Claude.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Connect in Claude (web, desktop and mobile)</p>
            <div className={body}>
              <p className={strong}>From the Claude directory</p>
              <ol className="list-decimal pl-6 flex flex-col gap-1">
                <li>In Claude, open <span className={strong}>Settings → Connectors</span> and browse the directory.</li>
                <li>Find <span className={strong}>Loraloop</span> and choose <span className={strong}>Connect</span>.</li>
                <li>Sign in to Loraloop in the window that opens and approve access.</li>
              </ol>
              <p className={`${strong} mt-2`}>As a custom connector</p>
              <ol className="list-decimal pl-6 flex flex-col gap-1">
                <li>Open <span className={strong}>Settings → Connectors → Add custom connector</span>.</li>
                <li>Name it <span className={code}>Loraloop</span> and paste this URL: <span className={code}>{MCP_URL}</span></li>
                <li>Choose <span className={strong}>Add</span>, then <span className={strong}>Connect</span>, sign in to Loraloop and approve access.</li>
              </ol>
              <p>On Team and Enterprise plans, an organization owner may need to add the connector first.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Claude Code</p>
            <div className={body}>
              <p>Add the server from your terminal, then run <span className={code}>/mcp</span> in Claude Code and choose Authenticate:</p>
              <pre className="font-mono text-[14px] bg-[#101828] text-[#e5e7eb] p-4 rounded-lg overflow-x-auto">
                claude mcp add --transport http loraloop {MCP_URL}
              </pre>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Pick a workspace</p>
            <div className={body}>
              <p>Each Loraloop workspace is one brand with its own connections, brand knowledge, posts and ads. If you have more than one, Claude asks which brand you mean and switches to it before doing any work.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Try asking</p>
            <div className={body}>
              <ul className="list-disc pl-6 flex flex-col gap-1">
                {examples.map((e) => (
                  <li key={e}>“{e}”</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Tools that only read</p>
            <div className={body}>
              <p>These never change anything in Loraloop or your connected accounts.</p>
              <ToolTable rows={readTools} />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Tools that make changes</p>
            <div className={body}>
              <p>Claude uses these only when you ask, and says what will change first. Consequential actions in Loraloop still go through your approval inbox.</p>
              <ToolTable rows={writeTools} />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Disconnect</p>
            <div className={body}>
              <p>In Claude, open <span className={strong}>Settings → Connectors</span>, choose Loraloop and select <span className={strong}>Disconnect</span>. This removes Claude's access; your Loraloop data stays in your account. To delete your data, see <a href="/data-deletion" className={link}>User Data Deletion</a>.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className={h2}>Privacy and support</p>
            <div className={body}>
              <p>The connector only reaches the workspace you sign in to and the accounts connected there. Read our <a href="/privacy-policy" className={link}>Privacy Policy</a>.</p>
              <p>Questions or problems: email <a href="mailto:loraloopai@gmail.com?subject=Claude%20connector" className={link}>loraloopai@gmail.com</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
