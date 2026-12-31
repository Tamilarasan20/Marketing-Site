---
title: Add your own tools
seo: Add a Custom MCP Server to Loraloop
description: Give your Loraloop team a tool you built, or any service that has an MCP server.
---
If a service has an MCP server, your team can use it. Only owners and admins can add one, and it belongs to one brand.

## Add a server

1. Open **Apps, Agents & Skills → MCP**.
2. Paste the server's `https` address.
3. Choose how it signs in.
4. Choose which teammates can use it.
5. Ask a teammate to use it once and look at the result.

| Sign-in | Use it when |
| --- | --- |
| **None** | The server is public |
| **Key or token** | You have a key. It is stored encrypted and never shown again |
| **Header name** | The server wants the key in a header with its own name |
| **Sign in** | The server opens a sign-in page |

## Good tools to add

- Your stock or price list, so ads stop when a product is sold out
- Your booking system, so Lora knows free places
- Your own database of customer questions

## Keep it safe

> A tool can read what a teammate sends to it. Add only servers you trust, and give a key with the smallest rights that work.

What comes back from a tool is treated as information. Approvals stay the same: a tool cannot approve a post or raise a budget.
