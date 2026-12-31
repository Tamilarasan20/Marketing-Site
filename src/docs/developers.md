---
title: For developers
seo: Loraloop for Developers: MCP Server, API Keys and Docs for AI
description: Use Loraloop from Claude Code, Cursor or your own agent, or add your own tools to Loraloop.
---
There are two directions. Your AI app can use Loraloop, and Loraloop can use your tools. Both work through MCP, a common way for AI apps to use tools.

```cards
Connect your AI app | Claude, ChatGPT, Claude Code, Codex, Cursor and more. | /docs/connect-ai-apps
MCP connector reference | Endpoint, sign-in, scopes, tools, limits and errors. | /docs/mcp
Add your own tools | Give your Loraloop team a tool you built. | /docs/own-tools
Docs for AI | These docs as plain text for an agent. | /docs/docs-for-ai
```

## The short version

The main server speaks streamable HTTP:

```
https://mcp.loraloop.com/api/mcp
```

Apps that can open a sign-in page need no key. Other tools use a key that starts with `llk_`.

## Safe by default

- A key has scopes: see, write or publish. Start with see.
- Content that Loraloop's AI makes still waits for approval.
- Each change is written to the log with the user and the tool.
