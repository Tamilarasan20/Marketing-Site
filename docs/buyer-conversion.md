# Measuring recurring revenue from Home 2

Start with stores already spending on Meta or Google and running email campaigns, then compare performance marketers and agencies managing multiple clients. The working hypothesis is that existing spend and frequent client work make Pro or Scale easier to justify.

## Events

Use unique visitors in Minilytics and separate organic, referral and paid traffic. A direct signup can skip the demo and pricing page.

| Event | What it measures |
| --- | --- |
| buyer_interest | A Home 2 audience or store link was selected |
| buyer_landing | A dedicated audience page was viewed |
| demo_approve | A simulated social schedule was approved |
| buyer_pricing | An audience reached pricing |
| plan_preview | A plan was selected on Home 2 |
| compare_plans | The Compare plans button on Home 2 was clicked |
| buyer_signup_intent | A signup link was clicked |

The buyer events carry the most recent audience in this tab. Unselected visitors remain separate. Use one signup-intent event per visitor. Counting legacy signup_click or choose_plan again would inflate the total. The plan field describes interest only. Explicit pricing choices pass the plan, billing period and tier through sign-in to checkout. GROWTH is Pro.

## Paid outcomes

Use a verified connection between the existing analytics visitor and the app account before reporting paid outcomes by audience. Confirm signup, first integration, first completed task and first real approval in the app. Confirm subscription status, discounts, cancellation and refunds in billing. Exclude simulated approvals and one-time charges.

Group new accounts by first paid month and acquisition channel. Count each billing account once, including agencies with many workspaces. Divide annual recurring charges by 12. Compare retained monthly recurring revenue at day 90 per 100 original visitors, time to first payment and customer acquisition cost. Report the number of visitors and payers alongside each rate. Review missed attribution separately.

Net new MRR equals new plus expansion and reactivation MRR minus contraction and churn. Annualized recurring revenue equals current MRR times 12. A click or signup contributes no revenue on its own.
