---
title: Setup
seo: How Self-Hosted Loraloop Setup Will Work (Coming Soon)
description: The two planned ways to install Loraloop on your own server.
---
There will be a guided way and a way for people who use Docker. The exact commands will be on this page on the day it opens. Please do not use commands from other sites that say they install Loraloop.

## Way 1: guided setup

This way needs no terminal.

1. You enter the address of your server and how to sign in to it.
2. The setup checks the machine: system, processor, free space.
3. It shows what it will install and where. You confirm.
4. It installs Loraloop as a service. It starts again by itself after a restart.
5. You open it in your browser and make the owner account.

The plan is that this needs no administrator rights, no Docker and no domain.

## Way 2: Docker

For people who already run servers with Docker.

1. Prepare a server with Ubuntu and Docker.
2. Point your own domain to it.
3. Start Loraloop with the settings file we will give you.
4. HTTPS is set up for your domain.
5. Open your domain and make the owner account.

## Which way?

| Choose guided setup if | Choose Docker if |
| --- | --- |
| It is for you or a small team | Many people will use it |
| You have a home server or Mac mini | You have a server with a domain |
| You do not want to use a terminal | You already run other things with Docker |

## After setup

Set up your brand as in [Get started](/docs/quick-start). Make a backup and restore it once, before you put real work in it.
