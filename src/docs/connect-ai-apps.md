---
title: Connect your AI app
seo: Connect Loraloop to Claude, ChatGPT, Cursor and Claude Code (MCP)
description: Use Loraloop inside Claude, ChatGPT, Claude Code, Codex, Cursor and other AI apps.
---
Ask your AI app about your ads, let it plan posts, or look up competitors without leaving the chat. You need a paid Loraloop plan.

In Loraloop, open **Apps, Agents & Skills → MCP**. It shows the steps for each app. The same steps are here.

## Claude

1. Open **Settings → Connectors** and add a custom connector.
2. Name it Loraloop and enter this address:

```
https://mcp.loraloop.com/api/mcp
```

3. Press **Connect**, sign in to Loraloop and approve access.

No key is needed. It works on claude.ai and in the Claude desktop app.

## ChatGPT

On a paid ChatGPT plan, on the web:

1. Open **Plugins**, press the plus button and choose **Add custom MCP server**.
2. Enter the address above, choose **OAuth** and press **Create**.
3. Install it. Then type `@` in a chat and pick Loraloop.

## Claude Code

Make a key in Loraloop under **Settings → API Keys**. Then run:

```
claude mcp add --transport http loraloop https://mcp.loraloop.com/api/mcp --header "Authorization: Bearer <llk_ key>"
```

Check it with `claude mcp list`.

## Codex

Save the key as `LORALOOP_API_KEY` on your computer. Add this to `~/.codex/config.toml`:

```
[mcp_servers.loraloop]
url = "https://mcp.loraloop.com/api/mcp"
bearer_token_env_var = "LORALOOP_API_KEY"
```

## Cursor

Add this to `~/.cursor/mcp.json`:

```
{
  "mcpServers": {
    "loraloop": {
      "url": "https://mcp.loraloop.com/api/mcp",
      "headers": { "Authorization": "Bearer <llk_ key>" }
    }
  }
}
```

For Gemini CLI, use the same text in `~/.gemini/settings.json` with `httpUrl` in place of `url`.

## Any other app

Add a streamable HTTP server with the address and the header `Authorization: Bearer <llk_ key>`. If the app can sign in with OAuth, it needs only the address.

> A key works like a password. It is shown once. Never put it in a chat, a picture or public code. If it gets out, delete it in Loraloop and make a new one.

## First things to try

- "List my Loraloop brands."
- "What needs my attention today in Loraloop?"
- "How did our ads do last week? Use Loraloop."
- "Draft a post about our new product with Loraloop. Do not schedule it."

## Questions

### Does it use my credits?

Reading your own data is light. Work done by Loraloop's AI, such as a chat with Lora, uses credits.

### Can my AI app publish without me?

It can only do what you allowed. Give it the see or write scope if it should not publish.

### How do I disconnect?

Remove the connector in your AI app. In Loraloop, delete the key or the connection. You can also switch off access for all AI apps at once.
