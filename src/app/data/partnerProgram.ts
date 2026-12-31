/** The partner program: the /partners and /partner-terms pages, and the partner links in src/lib/partnerLink.ts. */
import { PLANS } from './pricingPlans';

export const PARTNER_EMAIL = 'loraloopai@gmail.com';
export const PARTNER_JOIN_URL = 'https://app.loraloop.com/signin?next=/partner';

/** The app works with the same numbers: PARTNER in its referrals.constants.ts. */
export const PARTNER = { percent: 20, months: 12, linkDays: 60, holdDays: 30, minRedeem: 50, creditsPerDollar: 10 };

/** What one customer on the plan's lowest monthly price brings in. */
export const PARTNER_PLANS = PLANS.map((plan) => {
  const price = plan.tiers[0]!.prices.monthly;
  return { id: plan.id, name: plan.name, price, monthly: (price * PARTNER.percent) / 100 };
});

export const dollars = (amount: number) =>
  `$${amount.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 })}`;

const [starter, pro, scale] = PARTNER_PLANS;
const year = (monthly: number) => dollars(monthly * PARTNER.months);
const least = dollars(PARTNER.minRedeem);
const leastCredits = PARTNER.minRedeem * PARTNER.creditsPerDollar;

export const PARTNER_PAGE = {
  path: '/partners',
  title: `Partner Program: Earn ${PARTNER.percent}% for a Year`,
  description: `Share Loraloop and earn ${PARTNER.percent}% of what each new customer pays on their plan for ${PARTNER.months} months. Take it as cash or AI credits. Free to join.`,
  h1Lead: 'Share Loraloop.',
  h1Rest: `Earn ${PARTNER.percent}% for a year.`,
  lead: `Send people to Loraloop with your own link. When someone becomes a customer, you earn ${PARTNER.percent}% of what they pay on their plan for ${PARTNER.months} months. Take it as cash or as AI credits.`,
  definition: {
    q: 'What is the Loraloop partner program?',
    a: `The Loraloop partner program pays you for bringing new customers. You get a personal link and earn ${PARTNER.percent}% of each new customer's plan payments for ${PARTNER.months} months. From ${least}, you choose cash or AI credits. It is free to join, and you don't need a Loraloop plan.`,
  },
  who: [
    { title: 'Creators', body: 'You teach marketing, business or AI in videos, posts or a newsletter.', img: '/mascots/remy.webp', to: '/creators', link: 'Loraloop for creator campaigns' },
    { title: 'Agencies and freelancers', body: 'Your clients ask which tools to use, and you set them up.', img: '/mascots/lora.webp', to: '/for-agencies', link: 'Loraloop for agencies' },
    { title: 'SEO and AEO consultants', body: 'You help brands show up on Google and get named in AI answers.', img: '/mascots/sophie.webp', to: '/aeo', link: 'Loraloop for AI answers' },
    { title: 'People who build with AI', body: 'You share setups for Claude, ChatGPT and other AI tools.', img: '/mascots/leo.webp', to: '/integrations', link: 'Loraloop inside your AI' },
  ],
  steps: [
    { title: 'Join for free', body: 'Sign in with your email and accept the partner terms. Your link is ready right away.' },
    { title: 'Share your link', body: `Put it in a video, an article, a newsletter or a client email. It counts when someone signs up within ${PARTNER.linkDays} days of the click.` },
    { title: 'They become a customer', body: `You earn ${PARTNER.percent}% of every payment on their plan for ${PARTNER.months} months, extra seats and brands included.` },
    { title: 'Choose cash or credits', body: `Each amount is ready ${PARTNER.holdDays} days after the payment, in case of a refund. From ${least}, take it as cash or as AI credits.` },
  ],
  rules: [
    'Say that you earn a commission, next to the link.',
    'Only promise what Loraloop does today.',
    'No ads on the Loraloop name, no spam and no fake reviews.',
    'Your own plan does not count.',
  ],
  faq: [
    { q: 'How much can I earn?', a: `${PARTNER.percent}% of what each new customer pays on their plan. At monthly prices that is ${dollars(starter!.monthly)} a month for ${starter!.name}, ${dollars(pro!.monthly)} for ${pro!.name} and ${dollars(scale!.monthly)} for ${scale!.name}. Over ${PARTNER.months} months, one customer on ${pro!.name} brings you ${year(pro!.monthly)}. There is no limit on how many customers you bring.` },
    { q: 'Cash or credits: how does it work?', a: `You choose each time you redeem, from ${least}. Credits arrive at once: ${PARTNER.creditsPerDollar} AI credits for every $1, so ${least} is ${leastCredits} credits. Cash is sent by our team to the payout email you give us.` },
    { q: 'Do I need a Loraloop plan?', a: 'No. Joining is free. Without a plan, your account opens the partner page only: your link, your earnings and your payouts. The rest of Loraloop, and using AI credits, needs a plan.' },
    { q: 'What counts, and what does not?', a: 'Plan payments count, monthly or yearly, with extra seats and brands. Taxes, refunds, credit packs and Enterprise contracts do not.' },
    { q: 'What if a customer pays for a year at once?', a: `You earn ${PARTNER.percent}% of that payment, and it is ready after the same ${PARTNER.holdDays} days.` },
    { q: 'What happens when a customer cancels or gets a refund?', a: 'If they cancel, you keep what you earned until then. If we refund a payment, your share of that payment is taken back.' },
    { q: 'Can I run ads with my link?', a: 'Yes, but not on the name Loraloop or a misspelling of it, and not in a way that looks like the ad comes from us.' },
  ],
  links: [
    { href: '/partner-terms', label: 'Partner terms' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/interactive-demo', label: 'Try the demo' },
    { href: '/lora', label: 'What Loraloop does' },
  ],
  closing: { lead: 'Know someone', rest: 'who needs this?' },
};

export const PARTNER_TERMS = {
  path: '/partner-terms',
  updated: 'December 31, 2026',
  intro:
    'These terms cover the Loraloop partner program, run by Orimoretail Pvt. Ltd. ("Loraloop", "we", "us"). You accept them when you join. The Loraloop Terms of Service also apply. If the two disagree about the partner program, these terms win.',
  sections: [
    {
      title: 'Joining',
      items: [
        'You must be at least 18 years old, or a registered business, and allowed to receive payments from us.',
        'You join on the partner page in Loraloop. We may refuse or end a partnership that breaks these terms.',
        'You do not need a paid plan. Without one, your account opens the partner page only.',
        'You work for yourself. These terms do not make you our employee, agent or representative, and you cannot sign anything for us.',
      ],
    },
    {
      title: 'What you earn',
      items: [
        `You earn ${PARTNER.percent}% of what a new customer pays on a Starter, Pro or Scale plan, for ${PARTNER.months} months from their first payment. Extra seats and extra brands on the plan count too.`,
        'Your share is worked out on the amount we receive, after discounts and without taxes.',
        'Credit packs, pay-per-lookup charges and Enterprise contracts do not count, unless we agree to it in writing.',
        'You earn this share in place of the AI credits that other customers get for inviting a friend.',
      ],
    },
    {
      title: 'Which customers count',
      items: [
        `A customer counts when they click your link, create a new Loraloop account within ${PARTNER.linkDays} days and then pay for a plan.`,
        'People who already have a Loraloop account do not count. People who joined before you became a partner do not count either.',
        'If someone used the links of more than one partner, only the last link before they signed up counts.',
        'You cannot earn on your own account, or on an account you pay for or control.',
        'Sign-ups and payments count only when our system records them. If you think one is missing, email us within 60 days.',
      ],
    },
    {
      title: 'Cash or credits',
      items: [
        `Your share of a payment is ready ${PARTNER.holdDays} days after the customer paid.`,
        `You can redeem once you have at least ${least} ready. You redeem the whole amount that is ready, as cash or as AI credits.`,
        `Credits: ${PARTNER.creditsPerDollar} AI credits for every $1, added at once. Credits cannot be turned back into cash. You need a Loraloop plan to use them.`,
        'Cash: we send US dollars to the payout email you give us. We may first ask for details or a tax form that the law or the payment service requires.',
        'You pay your own taxes. Your bank or payment service may charge a fee or convert the currency.',
        'If a payment is refunded or disputed, your share of it is cancelled. If you already redeemed it, we take it off what you earn next.',
      ],
    },
    {
      title: 'How you may promote Loraloop',
      items: [
        'Say clearly, close to the link, that you may earn a commission. The law requires this in many countries.',
        'Be accurate. Do not promise results, rankings, a place in AI answers or features Loraloop does not have.',
        'Do not send spam, post fake reviews, hide where a link goes, or place links where they are not allowed.',
        'Do not buy ads on the name Loraloop or a misspelling of it. Do not register a domain or profile with our name in it.',
        'Do not offer cash back, or a discount we have not approved, in return for using your link.',
        'You may use our name and logo to talk about Loraloop while you are a partner. Do not change the logo or suggest that you are us.',
      ],
    },
    {
      title: 'Ending the partnership',
      items: [
        'You can leave at any time by email. We can end your partnership, or the program, with 30 days’ notice by email.',
        'If that happens without a breach, you still earn on the customers you already brought, until their 12 months are over.',
        'If you break these terms or commit fraud, we can end your partnership at once and cancel what you earned from it.',
      ],
    },
    {
      title: 'Changes and liability',
      items: [
        'We may change these terms. We will email you at least 30 days before a change that lowers what you earn. It will not affect customers you brought before the change.',
        'We do not promise that you will earn a certain amount, or that the program or its tracking will always work without errors.',
        'As far as the law allows, neither side is liable for indirect losses. Our total liability to you is limited to what you earned in the 12 months before the claim.',
        'The laws of India apply. The courts in Tamil Nadu, India, decide any dispute. Please email us first, so we can try to solve it together.',
      ],
    },
  ],
};

export const PARTNER_META = {
  path: PARTNER_PAGE.path,
  title: PARTNER_PAGE.title,
  description: PARTNER_PAGE.description,
  h1: `${PARTNER_PAGE.h1Lead} ${PARTNER_PAGE.h1Rest}`,
  summary: PARTNER_PAGE.lead,
  faq: PARTNER_PAGE.faq,
  sections: [
    { heading: PARTNER_PAGE.definition.q, text: PARTNER_PAGE.definition.a },
    { heading: 'What you earn per customer', items: PARTNER_PLANS.map((p) => `${p.name}, ${dollars(p.price)} a month: you earn ${dollars(p.monthly)} a month, ${year(p.monthly)} over ${PARTNER.months} months`) },
    { heading: 'Who it is for', items: PARTNER_PAGE.who.map((w) => `${w.title}. ${w.body}`) },
    { heading: 'How it works', items: PARTNER_PAGE.steps.map((s) => `${s.title}. ${s.body}`), ordered: true },
    { heading: 'The rules in short', items: PARTNER_PAGE.rules },
  ],
  links: PARTNER_PAGE.links,
};

export const PARTNER_TERMS_META = {
  path: PARTNER_TERMS.path,
  title: 'Partner Program Terms',
  description: `The terms of the Loraloop partner program: ${PARTNER.percent}% for ${PARTNER.months} months, which customers count, cash or credits, and how you may promote Loraloop.`,
  h1: 'Partner Program Terms',
  summary: 'The terms of the Loraloop partner program: what you earn, which customers count, cash or credits, and how you may promote Loraloop.',
  parent: { path: PARTNER_PAGE.path, name: 'Partner program' },
};
