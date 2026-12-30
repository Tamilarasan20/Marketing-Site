import { Mascot } from "../components/site/ui";
import type { ReactNode } from "react";

/**
 * Public documentation for the Loraloop MCP connector.
 *
 * Connector directories (Perplexity, ChatGPT, Claude) ask for an accessible
 * implementation, authentication, setup and brand page. They also read it
 * without running JavaScript, so prerender.mjs renders this route to static
 * markup next to /privacy-policy and /terms.
 */
export default function McpDocs() {
  return (
    <div className="pt-20 md:pt-32 pb-20 px-4">
      <div className="max-w-[860px] px-4 md:px-8 mx-auto">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Mascot name="leo" className="mb-3 -ml-2" />
              <h1 className="text-[#111111] font-semibold text-[44px] md:text-[64px] leading-[1.03] tracking-[-0.052em]">
              Loraloop MCP connector
            </h1>
            <p className="font-['General_Sans',sans-serif] font-medium text-[#6b7280] text-base">
              Implementation and authentication documentation &nbsp;|&nbsp; Last updated: December 8, 2026
            </p>
            <p className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7">
              This page documents the partner-hosted remote MCP server that lets an AI assistant work with a
              Loraloop marketing workspace. It covers the endpoint, OAuth flow, scopes, tools, limits, data
              handling, user setup and brand assets.
            </p>
            <p className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7">
              On this page: <a className="text-[#111111] underline underline-offset-4" href="#authentication">Authentication</a>
              {" · "}
              <a className="text-[#111111] underline underline-offset-4" href="#tools">Tools</a>
              {" · "}
              <a className="text-[#111111] underline underline-offset-4" href="#data">Data handling</a>
              {" · "}
              <a className="text-[#111111] underline underline-offset-4" href="#setup">Setup guide</a>
              {" · "}
              <a className="text-[#111111] underline underline-offset-4" href="#brand-assets">Brand assets</a>
            </p>
          </div>

          <Section title="At a glance">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  <Row label="Production endpoint" value={<code className="rounded bg-[#eef2f7] px-1.5 py-0.5 text-[13px]">https://mcp.loraloop.com/api/mcp/directory</code>} />
                  <Row label="Transport" value="Streamable HTTP (POST, GET, DELETE)" />
                  <Row label="Authentication" value="OAuth 2.1 with PKCE and Dynamic Client Registration" />
                  <Row label="MCP protocol" value="2025-11-25 (negotiates 2025-06-18, 2025-03-26, 2024-11-05)" />
                  <Row label="Endpoint model" value="Universal: one endpoint; the signed-in user's workspaces come from the token" />
                  <Row label="Scopes" value="loraloop:read, loraloop:write, loraloop:publish, loraloop:ai" />
                  <Row label="Operator" value="Orimoretail Pvt. Ltd. (Loraloop), India" />
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="How it works">
            <p>
              The MCP gateway speaks the Model Context Protocol and forwards the caller's bearer token to the
              Loraloop API. It is stateless: it stores no tool input or output. Loraloop is the OAuth 2.1
              authorization server and owns all durable state (clients, codes, tokens, API keys) in Postgres.
            </p>
            <pre className="overflow-x-auto rounded-[11px] bg-[#0f172a] p-4 text-[13px] leading-6 text-[#e5e7eb]">{`Perplexity / MCP client
   |  Streamable HTTP + OAuth 2.1
   v
MCP gateway (mcp.loraloop.com)  --Bearer-->  Loraloop API  -->  Postgres / Redis
                                                   |
                                                   +--> connected channels: Instagram, Facebook,
                                                        LinkedIn, TikTok, X, Meta Ads, Google Ads,
                                                        Google Analytics, Search Console,
                                                        Klaviyo, Mailchimp`}</pre>
          </Section>

          <Section title="Discovery">
            <p>The client starts from the endpoint and discovers the authorization server:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>GET /.well-known/oauth-protected-resource/api/mcp/directory</li>
              <li>GET /.well-known/oauth-authorization-server</li>
            </ul>
            <p>
              Both are served on https://mcp.loraloop.com. The resource metadata names https://api.loraloop.com
              as the authorization server, which exposes the authorization, token, registration and revocation
              endpoints.
            </p>
          </Section>

          <AnchorSection id="authentication" title="Authentication">
            <ol className="list-decimal pl-6 flex flex-col gap-2">
              <li>
                The client registers with Dynamic Client Registration (POST /v1/mcp/oauth/register). Redirect
                URIs must be absolute HTTPS URLs with no fragment; loopback HTTP and custom app schemes are
                accepted for native clients. No pre-approval of individual callback URLs is needed.
              </li>
              <li>The client opens the authorization endpoint with PKCE (S256) and the scopes it needs.</li>
              <li>The user signs in to Loraloop and sees a consent screen listing the scopes and the workspace.</li>
              <li>
                The client exchanges the code at POST /v1/mcp/oauth/token and receives an access token and a
                rotating refresh token.
              </li>
            </ol>
            <p>
              Access tokens are long-lived by product choice (expires_in 36,500 days) so assistant connections do
              not silently drop. Refresh tokens rotate on every use and the previous one is revoked. Tokens can
              be revoked at POST /v1/mcp/oauth/revoke, from Loraloop settings (revoke every token for a client),
              and by the per-user connector kill switch. Revocation takes effect immediately for access and
              refresh tokens.
            </p>
            <p className="rounded-[8px] border-l-4 border-[#14A148] bg-[#f0fdf4] px-4 py-3">
              The connector never receives a Loraloop password. It receives a scoped OAuth token for one user and
              can reach only the workspaces that user can already open.
            </p>
          </AnchorSection>

          <Section title="Scopes">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <Th>Scope</Th>
                    <Th>What it allows</Th>
                  </tr>
                </thead>
                <tbody>
                  <Row label="loraloop:read" value="Read brand knowledge, content, calendar, performance, ads and Search Console data." />
                  <Row label="loraloop:write" value="Create and edit content drafts, upload media, draft newsletter issues, record approval decisions." />
                  <Row label="loraloop:publish" value="Schedule, reschedule, cancel and publish approved content." />
                  <Row label="loraloop:ai" value="Run Lora chat turns that use the workspace's connected tools." />
                </tbody>
              </table>
            </div>
          </Section>

          <AnchorSection id="tools" title="Tools">
            <p>
              The directory build exposes a fixed list of named tools. Every tool acts on the workspace chosen in
              the conversation (default: the brand selected when connecting).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <Th>Tool</Th>
                    <Th>Job</Th>
                    <Th>Read or change</Th>
                  </tr>
                </thead>
                <tbody>
                  <Row label="list_workspaces, select_workspace, get_active_workspace" value="See the brands in the account and pick the active one" note="Read / session" />
                  <Row label="get_today, list_decisions" value="What needs attention and what waits for approval" note="Read" />
                  <Row label="run_chat_turn, get_chat_turn_result" value="Ask Lora to run a multi-step job in the workspace" note="Change (proposes work)" />
                  <Row label="decide_card_approval, get_card_approval_state" value="Approve or reject a card the user was shown, and read its state" note="Change / read" />
                  <Row label="create_content, list_content, get_content_item" value="Draft and read on-brand posts" note="Change / read" />
                  <Row label="schedule_post, list_scheduled_posts, reschedule_post, cancel_scheduled_post" value="Move approved content into the calendar" note="Change / read" />
                  <Row label="get_calendar, get_best_time_to_post" value="See what is scheduled and when to publish" note="Read" />
                  <Row label="search_brand_knowledge, get_brand_visual_context" value="Brand voice, facts, colours and visual rules" note="Read" />
                  <Row label="get_performance_overview, get_top_performing_content, get_post_performance, compare_periods" value="Social and content results" note="Read" />
                  <Row label="get_daily_ads_report, list_meta_campaigns, get_meta_ads_performance, list_google_ads_campaigns, get_google_ads_report, run_ads_audit, get_ads_audit" value="Paid media results, waste and audit findings" note="Read; budget changes are never applied" />
                  <Row label="get_search_performance, list_search_console_queries, list_search_console_pages, audit_website" value="Search Console and on-page issues" note="Read" />
                  <Row label="list_newsletters, draft_newsletter_issue, list_email_flows, get_email_flow" value="Email drafts and flows" note="Read / change (draft)" />
                  <Row label="search, fetch" value="The brand's own knowledge and content as sources" note="Read" />
                </tbody>
              </table>
            </div>
            <p>Every change is recorded in the workspace audit log with the user, tool, arguments and result.</p>
          </AnchorSection>

          <Section title="Limits, timeouts and retries">
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Per-IP limits: 20 requests per second, 500 per minute, 5,000 per hour. Over the limit returns HTTP 429 with Retry-After.</li>
              <li>OAuth endpoints are throttled separately per IP.</li>
              <li>
                The gateway waits 8 seconds for metadata, 20 seconds for a normal tool call and 60 seconds for
                long jobs (chat turn, media). A timeout returns a readable error, not a partial result.
              </li>
              <li>
                Retry 429 and 5xx once after the Retry-After interval. Do not retry writes blindly: read the
                state first (list_scheduled_posts, list_content).
              </li>
            </ul>
          </Section>

          <AnchorSection id="data" title="Data handling">
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>
                <strong>Stored in Loraloop:</strong> brand knowledge, content, calendar entries, media,
                connected-channel data and ads/analytics performance, held in Postgres and object storage.
              </li>
              <li>
                <strong>Not stored by the gateway:</strong> tool payloads. The gateway logs tool name, workspace
                id, status and latency; tokens and content are redacted.
              </li>
              <li>
                <strong>Retention:</strong> workspace data stays while the account is active, until the owner
                deletes it or asks for account deletion. Deletion removes it from primary storage within 30 days
                and from encrypted backups within 90 days.
              </li>
              <li>
                <strong>Residency:</strong> one production region on Railway (Asia-Pacific); no per-customer
                region choice today.
              </li>
              <li>
                <strong>Permissions:</strong> a token can only reach workspaces its user can open; a request for
                another workspace returns 404, not data.
              </li>
            </ul>
          </AnchorSection>

          <Section title="Errors and troubleshooting">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <Th>Symptom</Th>
                    <Th>Cause</Th>
                    <Th>Fix</Th>
                  </tr>
                </thead>
                <tbody>
                  <Row label="401 on every call" value="Token revoked or client registration expired" note="Reconnect the connector; the user consents again." />
                  <Row label="403 on schedule_post" value="Token lacks loraloop:publish" note="Reconnect and grant the publish scope." />
                  <Row label="404 on a tool result" value="The workspace is not visible to this user" note="Call list_workspaces and pick one the user owns." />
                  <Row label="429" value="Rate limit" note="Wait for Retry-After, then retry once." />
                </tbody>
              </table>
            </div>
          </Section>

          <AnchorSection id="setup" title="Setup guide">
            <p className="font-semibold text-[#101828]">Before you start</p>
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>A Loraloop account on any plan (Starter and above).</li>
              <li>Owner or admin rights on the workspace you want to connect.</li>
              <li>
                At least one channel connected in Loraloop for publishing or performance data (Instagram,
                Facebook, LinkedIn, TikTok, X, Meta Ads, Google Ads, Google Analytics, Search Console, Klaviyo or
                Mailchimp).
              </li>
            </ul>
            <p className="font-semibold text-[#101828]">Add the connector</p>
            <ol className="list-decimal pl-6 flex flex-col gap-1">
              <li>Open your assistant's connector settings and choose to add a custom connector.</li>
              <li>Enter the URL: https://mcp.loraloop.com/api/mcp/directory</li>
              <li>Your assistant opens the Loraloop sign-in page. Sign in with the account that owns the workspace.</li>
              <li>On the consent screen, check the scopes and approve. The assistant returns to your chat.</li>
              <li>
                Say "list my Loraloop workspaces". If you have more than one brand, pick one; the conversation
                stays on that brand until you switch.
              </li>
            </ol>
            <p className="rounded-[8px] border-l-4 border-[#14A148] bg-[#f0fdf4] px-4 py-3">
              Nothing publishes or changes a budget on its own. Content is created as a draft, and scheduling or
              approval is a separate step you confirm.
            </p>
            <p className="font-semibold text-[#101828]">Switching brands</p>
            <p>
              One workspace is active per conversation. Say "switch to the Acme workspace" or use the workspace
              picker. Results show the active brand as <strong>Brand: name</strong>.
            </p>
            <p className="font-semibold text-[#101828]">Disconnect</p>
            <p>
              Remove the connector in your assistant, and revoke the connection in Loraloop under Settings, then
              Connected apps. Revoking takes effect immediately.
            </p>
          </AnchorSection>

          <AnchorSection id="brand-assets" title="Brand assets">
            <p>
              Use the icon as supplied; do not recolour, rotate or add effects. Minimum size 24 px on screen,
              clear space of at least the loop width.
            </p>
            <div className="flex flex-wrap items-center gap-6 rounded-[11px] border border-[#e5e7eb] bg-white p-5">
              <img src="/logo.svg" alt="Loraloop icon: white loop on a green rounded square" className="h-[88px] w-[88px] rounded-[20px]" />
              <div className="flex flex-col gap-1">
                <a className="text-[#111111] underline underline-offset-4" href="/logo.svg" download>
                  Download SVG
                </a>
                <a className="text-[#111111] underline underline-offset-4" href="/logo-512.png" download>
                  Download PNG (512 px)
                </a>
                <a className="text-[#111111] underline underline-offset-4" href="/lora-og.jpg" download>
                  Download social card
                </a>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <Th>Colour</Th>
                    <Th>Value</Th>
                    <Th>Use</Th>
                  </tr>
                </thead>
                <tbody>
                  <Row label="Loraloop green" value="#14A148" note="Icon field, accents, positive states" />
                  <Row label="White" value="#FFFFFF" note="Loop mark on green" />
                  <Row label="Ink" value="#111827" note="Text on light backgrounds" />
                  <Row label="Canvas" value="#F9FAFB" note="Page background" />
                </tbody>
              </table>
            </div>
            <p>
              Name: Loraloop (one word, capital L only). Not LoraLoop, Lora Loop or Loraloop AI Team. Descriptor:
              AI marketing team. Legal entity: Orimoretail Pvt. Ltd.
            </p>
            <p className="font-semibold text-[#101828]">Connector card copy</p>
            <p><strong>Name:</strong> Loraloop</p>
            <p><strong>Headline:</strong> Run your marketing: performance, content and posts, with your approval.</p>
            <p>
              <strong>Description:</strong> Loraloop connects your marketing workspace to Perplexity so you can
              review performance across social, SEO and paid ads, draft on-brand content, and schedule posts with
              your approval. Requires a Loraloop account with a connected brand workspace.
            </p>
          </AnchorSection>

          <Section title="Support and policies">
            <p>
              Support: <a className="text-[#111111] underline underline-offset-4" href="/contact">loraloop.com/contact</a>{" "}
              and loraloopai@gmail.com, Monday to Friday 09:00 to 18:00 IST.
            </p>
            <p>
              Privacy policy: <a className="text-[#111111] underline underline-offset-4" href="/privacy-policy">loraloop.com/privacy-policy</a>
              {" · "}
              Terms: <a className="text-[#111111] underline underline-offset-4" href="/terms">loraloop.com/terms</a>
            </p>
            <p className="text-[#6b7280] text-sm">Orimoretail Pvt. Ltd. (Loraloop), India.</p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-['Satoshi',sans-serif] font-bold text-[#101828] text-2xl leading-8">{title}</h2>
      <div className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7 flex flex-col gap-3">
        {children}
      </div>
    </div>
  );
}

function AnchorSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="flex flex-col gap-3 scroll-mt-24">
      <h2 className="font-['Satoshi',sans-serif] font-bold text-[#101828] text-2xl leading-8">{title}</h2>
      <div className="font-['General_Sans',sans-serif] font-medium text-[#374151] text-base leading-7 flex flex-col gap-3">
        {children}
      </div>
    </div>
  );
}

function Th({ children }: { children: ReactNode }) {
  return (
    <th className="border-b border-[#e5e7eb] bg-[#f3f4f6] px-3 py-2 text-left font-semibold text-[#101828]">
      {children}
    </th>
  );
}

function Row({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <tr>
      <td className="border-b border-[#e5e7eb] px-3 py-2 align-top font-semibold text-[#101828]">{label}</td>
      <td className="border-b border-[#e5e7eb] px-3 py-2 align-top">{value}</td>
      {note !== undefined && <td className="border-b border-[#e5e7eb] px-3 py-2 align-top">{note}</td>}
    </tr>
  );
}
