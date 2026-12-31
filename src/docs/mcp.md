---
title: Loraloop MCP connector
seo: Loraloop MCP Connector: Endpoint, OAuth, Scopes and Tools
description: Endpoint, OAuth 2.1 authentication, scopes, tools, limits, data handling, setup and brand assets for the Loraloop MCP connector.
---
This page documents the partner-hosted remote MCP server that lets an AI assistant work with a Loraloop marketing workspace. A workspace is one brand. Last updated: December 8, 2026.

## At a glance

| Item | Value |
| --- | --- |
| Production endpoint | `https://mcp.loraloop.com/api/mcp/directory` |
| Transport | Streamable HTTP (POST, GET, DELETE) |
| Authentication | OAuth 2.1 with PKCE and Dynamic Client Registration |
| MCP protocol | 2025-11-25 (negotiates 2025-06-18, 2025-03-26, 2024-11-05) |
| Endpoint model | Universal: one endpoint; the signed-in user's workspaces come from the token |
| Scopes | `loraloop:read`, `loraloop:write`, `loraloop:publish`, `loraloop:ai` |
| Operator | Orimoretail Pvt. Ltd. (Loraloop), India |

This is the endpoint that connector directories use. To connect your own AI app with every Loraloop tool, see [Connect your AI app](/docs/connect-ai-apps).

## How it works

The MCP gateway speaks the Model Context Protocol and forwards the caller's bearer token to the Loraloop API. It is stateless: it stores no tool input or output. Loraloop is the OAuth 2.1 authorization server and owns all durable state (clients, codes, tokens, API keys) in Postgres.

```
Perplexity / MCP client
   |  Streamable HTTP + OAuth 2.1
   v
MCP gateway (mcp.loraloop.com)  --Bearer-->  Loraloop API  -->  Postgres / Redis
                                                   |
                                                   +--> connected channels: Instagram, Facebook,
                                                        LinkedIn, TikTok, X, Meta Ads, Google Ads,
                                                        Google Analytics, Search Console,
                                                        Klaviyo, Mailchimp
```

## Discovery

The client starts from the endpoint and discovers the authorization server:

- `GET /.well-known/oauth-protected-resource/api/mcp/directory`
- `GET /.well-known/oauth-authorization-server`

Both are served on `https://mcp.loraloop.com`. The resource metadata names `https://api.loraloop.com` as the authorization server, which exposes the authorization, token, registration and revocation endpoints.

## Authentication {#authentication}

1. The client registers with Dynamic Client Registration (`POST /v1/mcp/oauth/register`). Redirect URIs must be absolute HTTPS URLs with no fragment; loopback HTTP and custom app schemes are accepted for native clients. No pre-approval of individual callback URLs is needed.
2. The client opens the authorization endpoint with PKCE (S256) and the scopes it needs.
3. The user signs in to Loraloop and sees a consent screen listing the scopes and the workspace.
4. The client exchanges the code at `POST /v1/mcp/oauth/token` and receives an access token and a rotating refresh token.

Access tokens are long-lived by product choice (`expires_in` 36,500 days) so assistant connections do not silently drop. Refresh tokens rotate on every use and the previous one is revoked. Tokens can be revoked at `POST /v1/mcp/oauth/revoke`, from Loraloop settings (revoke every token for a client), and by the per-user connector kill switch. Revocation takes effect immediately for access and refresh tokens.

> The connector never receives a Loraloop password. It receives a scoped OAuth token for one user and can reach only the workspaces that user can already open.

## Scopes

| Scope | What it allows |
| --- | --- |
| `loraloop:read` | Read brand knowledge, content, calendar, performance, ads and Search Console data |
| `loraloop:write` | Create and edit content drafts, upload media, draft newsletter issues, record approval decisions |
| `loraloop:publish` | Schedule, reschedule, cancel and publish approved content |
| `loraloop:ai` | Run Lora chat turns that use the workspace's connected tools |

## Tools {#tools}

The directory build exposes a fixed list of named tools. Every tool acts on the workspace chosen in the conversation (default: the brand selected when connecting).

| Tool | Job | Read or change |
| --- | --- | --- |
| `list_workspaces`, `select_workspace`, `get_active_workspace` | See the brands in the account and pick the active one | Read / session |
| `get_today`, `list_decisions` | What needs attention and what waits for approval | Read |
| `run_chat_turn`, `get_chat_turn_result` | Ask Lora to run a multi-step job in the workspace | Change (proposes work) |
| `decide_card_approval`, `get_card_approval_state` | Approve or reject a card the user was shown, and read its state | Change / read |
| `create_content`, `list_content`, `get_content_item` | Draft and read on-brand posts | Change / read |
| `schedule_post`, `list_scheduled_posts`, `reschedule_post`, `cancel_scheduled_post` | Move approved content into the calendar | Change / read |
| `get_calendar`, `get_best_time_to_post` | See what is scheduled and when to publish | Read |
| `search_brand_knowledge`, `get_brand_visual_context` | Brand voice, facts, colours and visual rules | Read |
| `get_performance_overview`, `get_top_performing_content`, `get_post_performance`, `compare_periods` | Social and content results | Read |
| `get_daily_ads_report`, `list_meta_campaigns`, `get_meta_ads_performance`, `list_google_ads_campaigns`, `get_google_ads_report`, `run_ads_audit`, `get_ads_audit` | Paid media results, waste and audit findings | Read; budget changes are never applied |
| `get_search_performance`, `list_search_console_queries`, `list_search_console_pages`, `audit_website` | Search Console and on-page issues | Read |
| `list_newsletters`, `draft_newsletter_issue`, `list_email_flows`, `get_email_flow` | Email drafts and flows | Read / change (draft) |
| `search`, `fetch` | The brand's own knowledge and content as sources | Read |

Every change is recorded in the workspace audit log with the user, tool, arguments and result.

## Limits, timeouts and retries

- Per-IP limits: 20 requests per second, 500 per minute, 5,000 per hour. Over the limit returns HTTP 429 with Retry-After.
- OAuth endpoints are throttled separately per IP.
- The gateway waits 8 seconds for metadata, 20 seconds for a normal tool call and 60 seconds for long jobs (chat turn, media). A timeout returns a readable error, not a partial result.
- Retry 429 and 5xx once after the Retry-After interval. Do not retry writes blindly: read the state first (`list_scheduled_posts`, `list_content`).

## Data handling {#data}

- **Stored in Loraloop:** brand knowledge, content, calendar entries, media, connected-channel data and ads/analytics performance, held in Postgres and object storage.
- **Not stored by the gateway:** tool payloads. The gateway logs tool name, workspace id, status and latency; tokens and content are redacted.
- **Retention:** workspace data stays while the account is active, until the owner deletes it or asks for account deletion. Deletion removes it from primary storage within 30 days and from encrypted backups within 90 days.
- **Residency:** one production region on Railway (Asia-Pacific); no per-customer region choice today.
- **Permissions:** a token can only reach workspaces its user can open; a request for another workspace returns 404, not data.

## Errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| 401 on every call | Token revoked or client registration expired | Reconnect the connector; the user consents again |
| 403 on `schedule_post` | Token lacks `loraloop:publish` | Reconnect and grant the publish scope |
| 404 on a tool result | The workspace is not visible to this user | Call `list_workspaces` and pick one the user owns |
| 429 | Rate limit | Wait for Retry-After, then retry once |

## Setup guide {#setup}

### Before you start

- A Loraloop account on any plan (Starter and above).
- Owner or admin rights on the workspace you want to connect.
- At least one channel connected in Loraloop for publishing or performance data (Instagram, Facebook, LinkedIn, TikTok, X, Meta Ads, Google Ads, Google Analytics, Search Console, Klaviyo or Mailchimp).

### Add the connector

1. Open your assistant's connector settings and choose to add a custom connector.
2. Enter the URL: `https://mcp.loraloop.com/api/mcp/directory`
3. Your assistant opens the Loraloop sign-in page. Sign in with the account that owns the workspace.
4. On the consent screen, check the scopes and approve. The assistant returns to your chat.
5. Say "list my Loraloop workspaces". If you have more than one brand, pick one; the conversation stays on that brand until you switch.

> Nothing publishes or changes a budget on its own. Content is created as a draft, and scheduling or approval is a separate step you confirm.

### Switching brands

One workspace is active per conversation. Say "switch to the Acme workspace" or use the workspace picker. Results show the active brand as **Brand: name**.

### Disconnect

Remove the connector in your assistant, and revoke the connection in Loraloop under Settings, then Connected apps. Revoking takes effect immediately.

## Brand assets {#brand-assets}

Use the icon as supplied; do not recolour, rotate or add effects. Minimum size 24 px on screen, clear space of at least the loop width.

- [Icon as SVG](/logo.svg)
- [Icon as PNG, 512 px](/logo-512.png)
- [Social card](/lora-og.jpg)

| Colour | Value | Use |
| --- | --- | --- |
| Loraloop green | `#14A148` | Icon field, accents, positive states |
| White | `#FFFFFF` | Loop mark on green |
| Ink | `#111827` | Text on light backgrounds |
| Canvas | `#F9FAFB` | Page background |

Name: Loraloop (one word, capital L only). Not LoraLoop, Lora Loop or Loraloop AI Team. Descriptor: AI marketing team. Legal entity: Orimoretail Pvt. Ltd.

### Connector card copy

- **Name:** Loraloop
- **Headline:** Run your marketing: performance, content and posts, with your approval.
- **Description:** Loraloop connects your marketing workspace to Perplexity so you can review performance across social, SEO and paid ads, draft on-brand content, and schedule posts with your approval. Requires a Loraloop account with a connected brand workspace.

## Support and policies

Support: [loraloop.com/contact](/contact) and loraloopai@gmail.com, Monday to Friday 09:00 to 18:00 IST.

[Privacy policy](/privacy-policy) and [terms](/terms). Orimoretail Pvt. Ltd. (Loraloop), India.
