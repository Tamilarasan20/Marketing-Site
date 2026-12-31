---
title: Bring back full carts
seo: Write a Cart Reminder Email That Brings Buyers Back
description: Set up two friendly emails for people who almost bought.
who: elliot
---
Someone filled a cart and left. Maybe the phone rang. A short, friendly email brings some of them back, and you set it up once.

```chat Elliot
you: Set up a reminder for people who leave a full cart.
doing: Reading your brand page and past emails
say: Two emails. The first only helps, with no discount. The second adds free delivery. Anyone who buys gets no more emails.
card: Cart reminder
row: After 3 hours | You left something behind
row: After 2 days | Delivery is on us
row: Stops when | They order
button: Send me a test
```

## Set it up

1. Connect [your shop](/docs/connect-shop) and [your email tool](/docs/connect-email).
2. Ask for the flow:

```ask Elliot
Build a cart reminder with two emails. First email after 3 hours: friendly, show what is in the cart, no discount. Second email after 2 days: offer free delivery. Stop when the person orders. Leave out people who got one in the last 30 days.
```

3. Read both emails on your phone. Press the button in each one.
4. Turn it on under **Workflows → Email flows**. Nothing is sent before that.

![The Email flows page with a welcome series and a cart reminder.](/docs/img/workflows.webp)

## Make it yours

```ask Elliot
Write the first email again, shorter. Three sentences and one button. Answer the question most people have before they buy.
```

```ask Nora
How much did the cart reminder bring in last month? Which of the two emails did more?
```

## Good to know

- Email flows are part of **Pro** and **Scale**.
- Do not start with a discount. People learn to leave the cart and wait for it.
- Send only to people who may get marketing emails from you, and keep the way to stop in every email.
