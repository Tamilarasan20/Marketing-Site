---
title: Connect other social accounts
seo: Connect LinkedIn, X, TikTok, YouTube and More
description: What each network asks for, and where to find it.
who: buzz
---
Most networks need only a sign-in. A few ask for a key or a password that you make there. This page shows where to find it.

You need to be an owner or admin in Loraloop. For Instagram and Facebook, see [Connect Instagram and Facebook](/docs/connect-meta).

## Sign in and done

Open **Apps, Agents & Skills → Apps**, find the network, press connect and sign in on its own page. This is how **LinkedIn**, **X**, **TikTok** and **YouTube** work.

Sign in with the account that owns the page or channel. If you use several accounts, first check which one is open in your browser.

## Networks that need a key

Bluesky, Mastodon and Telegram channels are not in every account yet. If you see yours in the list, use the steps below. If you do not, it cannot be connected there for now.

## Bluesky

1. In Bluesky, open **Settings → Privacy & security → App passwords** and make one.
2. Enter your handle and this app password in Loraloop.

Do not use your main password. It is not needed.

## Mastodon

1. In your Mastodon server, open **Preferences → Development → New application**.
2. Allow **read** and **write**, then copy the access token.
3. In Loraloop, enter the address of your server and the token.

## Telegram

1. In Telegram, write to **@BotFather** and make a bot. You get a token.
2. Add the bot to your channel as an admin.
3. In Loraloop, enter the token and the channel, such as `@mychannel`.

## Can I publish there?

Not every connected app can publish. Press **New post** in the [Calendar](/docs/calendar) to see the accounts that can.

```ask Buzz
Which of our connected accounts can you publish to? For each one, tell me how often we posted in the last month and what worked best.
```

## If it stops working

Networks sometimes ask you to sign in again, often after a new password. The app then shows that you are signed out. Open it and connect again. Posts that failed are in the Calendar with the reason.
