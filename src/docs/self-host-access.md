---
title: Reach it from anywhere
seo: Access a Self-Hosted Loraloop Server Safely (Coming Soon)
description: Planned ways to open your own Loraloop server from other places and devices.
---
A new server will answer only on its own machine. You then choose who can reach it.

## Four ways

| Way | Good for | You need |
| --- | --- | --- |
| **Your own domain** | A team in many places | A domain, and ports 80 and 443 open |
| **Private network** | A few people who want it hidden | A tool such as Tailscale on each device |
| **A proxy you already run** | Companies with their own setup | HTTPS on that proxy |
| **Only at home or in the office** | One place, no access from outside | Nothing more |

If you are not sure, take the private network. Nobody outside can even see that the server exists.

## Add a phone or a second computer

You will pair each device with a code that works once and ends after 10 minutes. You can see all paired devices and remove one at any time.

## One mistake to avoid

> Do not open the server's own port to the internet in your router. Use one of the four ways above. They add HTTPS and sign-in protection.
