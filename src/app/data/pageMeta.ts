/**
 * SEO metadata for the main (non-blog) pages. prerender.mjs writes each page's HTML with its
 * own title, description, canonical, H1, summary and JSON-LD, so crawlers and AI answer
 * engines no longer see the home page's generic tags on every route.
 *
 * `title` is used as "<title> | Loraloop" unless `fullTitle` is set; keep the result at or
 * under 60 characters. `h1` must match the H1 the React page renders.
 */
import { jobPagesOf, segments, SHARED_FAQ } from './segments';
import { DESKTOP_AND_HOSTING } from './features';
import { CREATORS_META } from './creatorCampaigns';
import { ENTERPRISE_META } from './enterprise';
import { GROWTH_META } from './growthPages';
import { guideSection } from './guides';
import { INTEGRATION_META } from './integrations';
import { agents, type Agent } from './agents';
import { HOME_DEFINITION } from './homeContent';
import { DEMO_CHATS, LIVE_DEMO } from './liveDemo';
import { MARKET_FAQ, MARKET_GROUPS, MARKET_LINKS } from './marketData';
import { NEW_YEAR_META } from './newYear';
import { OWN_AI_META } from './ownAi';
import { PARTNER_META, PARTNER_TERMS_META } from './partnerProgram';
import { SOLUTIONS_META } from './solutions';
import { ENTERPRISE_FEATURES, PLANS, PRICING_FAQ, PRICING_H1 } from './pricingPlans';
import { META_AUDIT_ANSWER, META_AUDIT_CHECKS, META_AUDIT_OUTPUT, META_AUDIT_DESCRIPTION, META_AUDIT_FAQ, META_AUDIT_H1, META_AUDIT_PATH, META_AUDIT_TITLE } from './metaAudit';
import {
  DOWNLOAD_ANSWER, DOWNLOAD_DESCRIPTION, DOWNLOAD_FAQ, DOWNLOAD_H1, DOWNLOAD_PATH, DOWNLOAD_TITLE,
  HOSTING_ANSWER, HOSTING_DESCRIPTION, HOSTING_FAQ, HOSTING_H1, HOSTING_PATH, HOSTING_TITLE,
} from './hosting';

const APP_LINKS = [
  { href: DOWNLOAD_PATH, label: 'Download the desktop app' },
  { href: HOSTING_PATH, label: 'Hosted Loraloop' },
];

export interface PageMeta {
  path: string;
  title: string;
  /** Exact <title> when the page should not get the " | Loraloop" suffix (the home page). */
  fullTitle?: string;
  description: string;
  h1: string;
  summary: string;
  /** Plain links listed in the prerendered body so crawlers can follow them. */
  links?: { href: string; label: string }[];
  faq?: { q: string; a: string }[];
  /** The rest of the page as plain text, for crawlers that don't run JavaScript and for AI apps (<path>.md, llms-full.txt). English pages only. */
  sections?: { heading: string; text?: string; items?: string[]; ordered?: boolean; table?: { columns: string[]; rows: string[][] }; source?: { text: string; label: string; href: string } }[];
  /** The page above this one in the breadcrumb, when that isn't the home page. */
  parent?: { path: string; name: string };
  /** The page's own picture for shared links, 1200x630. Without it the page uses the site's. */
  image?: { src: string; alt: string };
  /** Adds SoftwareApplication schema with the plan prices. */
  product?: boolean;
}

const AGENT_LINKS = [
  { href: '/ai-marketing-lead', label: 'Lora, AI Marketing Lead' },
  { href: '/ai-ads-manager', label: 'Sam, AI Ads Manager' },
  { href: '/ai-seo-geo-strategist', label: 'Sophie, AI SEO and GEO Strategist' },
  { href: '/ai-email-marketer', label: 'Elliot, AI Email Marketer' },
];

const SEGMENT_META: PageMeta[] = segments.map((seg) => ({
  path: seg.slug,
  title: seg.title,
  description: seg.description,
  h1: `${seg.h1Lead} ${seg.h1Rest}`,
  summary: seg.answer,
  faq: [...seg.faq, ...SHARED_FAQ],
  sections: [
    { heading: 'What it does for you', items: seg.jobs.map((j) => `${j.title}. ${j.body} (${j.tools.join(', ')})`) },
    guideSection(seg.slug),
    { heading: 'An example week', items: seg.week.map((w) => `${w.day}: ${w.task}`) },
    { heading: 'Works with', text: `${seg.stack.join(', ')}, and 4,000+ more.` },
  ],
  links: [
    ...jobPagesOf(seg),
    ...(seg.guides ?? []).map((g) => ({ href: g.to, label: g.title })),
    ...segments.filter((o) => o.slug !== seg.slug).map((o) => ({ href: o.slug, label: o.menuLabel })),
    { href: OWN_AI_META.path, label: 'Bring your own AI' },
    { href: '/pricing', label: 'Pricing' },
  ],
}));

const APP_META: PageMeta[] = [
  {
    path: DOWNLOAD_PATH,
    title: DOWNLOAD_TITLE,
    description: DOWNLOAD_DESCRIPTION,
    h1: DOWNLOAD_H1,
    summary: DOWNLOAD_ANSWER,
    faq: DOWNLOAD_FAQ,
    links: [...APP_LINKS.filter((l) => l.href !== DOWNLOAD_PATH), { href: '/pricing', label: 'Pricing' }],
  },
  {
    path: HOSTING_PATH,
    title: HOSTING_TITLE,
    description: HOSTING_DESCRIPTION,
    h1: HOSTING_H1,
    summary: HOSTING_ANSWER,
    faq: HOSTING_FAQ,
    links: [...APP_LINKS.filter((l) => l.href !== HOSTING_PATH), { href: '/pricing', label: 'Pricing' }],
  },
];

/** What an agent does and when. The result numbers and quotes on the agent pages stay off crawler text. */
const agentSections = (a: Agent): PageMeta['sections'] => [
  { heading: `What ${a.name} does`, items: a.features.map((f) => `${f.title}. ${f.desc}`) },
];

export const pageMeta: PageMeta[] = [
  ...SEGMENT_META,
  ...(DESKTOP_AND_HOSTING ? APP_META : []),
  ...INTEGRATION_META,
  OWN_AI_META,
  NEW_YEAR_META,
  ENTERPRISE_META,
  CREATORS_META,
  ...GROWTH_META,
  SOLUTIONS_META,
  PARTNER_META,
  PARTNER_TERMS_META,
  {
    path: META_AUDIT_PATH,
    title: META_AUDIT_TITLE,
    description: META_AUDIT_DESCRIPTION,
    h1: META_AUDIT_H1,
    summary: META_AUDIT_ANSWER,
    faq: META_AUDIT_FAQ,
    sections: [
      { heading: 'What the audit checks', items: META_AUDIT_CHECKS.map((c) => `${c.title}: ${c.body}`) },
      { heading: 'What you get', items: META_AUDIT_OUTPUT.map((o) => `${o.title}: ${o.body}`) },
    ],
    links: [
      { href: '/blog/creative-fatigue-meta-ads-detect-and-fix', label: 'Creative fatigue on Meta ads' },
      { href: '/blog/meta-ads-cpm-rising-how-to-lower-cost-per-result', label: 'Lower your Meta cost per result' },
      { href: '/for-media-buyers', label: 'Loraloop for media buyers' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    path: LIVE_DEMO.path,
    title: LIVE_DEMO.title,
    description: LIVE_DEMO.description,
    h1: LIVE_DEMO.h1,
    summary: LIVE_DEMO.lead,
    parent: { path: '/demo', name: 'Product demo' },
    sections: DEMO_CHATS.map((c) => ({
      heading: `${c.name}, ${c.role}`,
      text: `“${c.ask}” ${c.answer}`,
      items: [...c.card.rows.map((r) => `${r.name}: ${r.value}`), `${c.approval.title} ${c.approval.detail}`],
    })),
    links: [{ href: '/demo', label: 'Watch the 86-second demo' }, { href: '/pricing', label: 'Pricing' }],
  },
  {
    path: '/market-intelligence',
    title: 'Market Intelligence for your own AI',
    description: 'See if AI recommends you, what competitors run and what customers want. Ask in Claude, ChatGPT, Grok, Muse or Manus, and pay per lookup.',
    h1: "See what's working in your market",
    summary: 'Connect Loraloop to the AI you already use and ask about AI answers, search, competitor ads, social trends, reviews, people and companies. Loraloop checks 150+ sources and brings the answer back into your chat.',
    product: true,
    sections: [
      guideSection('/market-intelligence'),
      ...MARKET_GROUPS.map((g) => ({ heading: `${g.name} (${g.size})`, text: `For example: “${g.ask}”`, items: g.items.map(([, name, what]) => `${name}: ${what}`) })),
    ],
    faq: MARKET_FAQ,
    links: MARKET_LINKS,
  },
  {
    path: '/pricing',
    title: 'Pricing: Plans and Credits',
    description: 'Loraloop plans start at $39 a month (Starter), $99 (Pro) and $199 (Scale), 25% off annual.',
    h1: PRICING_H1,
    summary: 'Starter from $39 a month, Pro from $99 and Scale from $199, each with a set number of monthly credits and 25% off annual billing. No contracts; cancel anytime. Enterprise plans are custom.',
    faq: PRICING_FAQ,
    product: true,
    sections: [
      ...PLANS.map((p) => ({
        heading: `${p.name}: from $${p.tiers[0]!.prices.monthly} a month`,
        text: `${p.description} ${p.meta}. ${p.tiers[0]!.credits.toLocaleString('en-US')} AI credits a month. ${p.featuresIntro}:`,
        items: p.groups.map((g) => `${g.title}: ${g.features.join('; ')}${g.note ? ` (${g.note})` : ''}`),
      })),
      { heading: 'Enterprise: custom price', items: ENTERPRISE_FEATURES },
    ],
    links: [{ href: '/', label: 'How Loraloop works' }, { href: OWN_AI_META.path, label: 'Bring your own AI' }, ...AGENT_LINKS],
  },
  {
    path: '/solution',
    title: 'AI Marketing Employees for Every Channel',
    description: 'Meet the AI employees behind Loraloop: a marketing lead, an ads manager, an SEO and GEO strategist and an email marketer that work as one team.',
    h1: 'AI marketing employees that work as one team',
    summary: 'Each Loraloop AI employee owns one marketing job and shares one brand knowledge base with the others, so strategy, ads, SEO, email and social read like one team.',
    sections: [{ heading: 'The team', items: HOME_DEFINITION.roles }],
    links: AGENT_LINKS,
  },
  {
    path: '/ai-marketing-lead',
    title: 'Lora, the AI Marketing Lead for Lean Teams',
    description: 'Lora plans your marketing, coordinates the AI team and sends a daily briefing on ads, email, SEO and social. You approve every move.',
    h1: "Hi, I'm Lora, your autonomous AI Marketing Lead.",
    summary: 'Lora turns your goals and data into a weekly plan, hands work to the ads, SEO and email agents, and reports what shipped and how it performed each morning.',
    sections: agentSections(agents.lora),
    faq: agents.lora.faqs,
    product: true,
    links: AGENT_LINKS.filter((l) => l.href !== '/ai-marketing-lead'),
  },
  {
    path: '/tools',
    title: 'AI Marketing Tools and Free Calculators',
    description: 'See finished examples of ad copy, hooks, product descriptions and more, then create yours in Loraloop. Plus free ROAS, AEO and schema tools.',
    h1: 'AI marketing tools and free calculators',
    summary: 'Each tool shows a finished example. Say what you need, then create it in Loraloop on any plan. The calculators for ROAS, ROI, hook rate and ad budgets are free, and so are the AEO checker, schema markup generator, robots.txt tester and UTM link builder.',
    links: [{ href: '/tools/aeo-checker', label: 'AEO checker' }, { href: '/tools/schema-markup-generator', label: 'Schema markup generator' }, { href: '/tools/robots-txt-tester', label: 'Robots.txt tester' }, { href: '/tools/utm-builder', label: 'UTM link builder' }, { href: '/tools/break-even-roas-calculator', label: 'Break-even ROAS calculator' }, { href: '/tools/hook-rate-calculator', label: 'Hook rate calculator' }, { href: '/tools/google-ads-budget-calculator', label: 'Google Ads budget calculator' }],
  },
  {
    path: '/about',
    title: 'About Loraloop',
    description: 'Loraloop builds an AI marketing team for anyone who does marketing or sales: ads, AEO, SEO, email and social, with a person approving what goes live.',
    h1: 'About Loraloop',
    summary: 'Loraloop builds AI agents that plan and run marketing for anyone, from one person to a large team: creators, founders, marketers, sales teams, brands, startups, agencies and local businesses.',
    sections: [
      { heading: HOME_DEFINITION.question, text: HOME_DEFINITION.answer, items: HOME_DEFINITION.roles },
      { heading: 'Where the data comes from', text: HOME_DEFINITION.data },
      { heading: 'Compared with an agency or a writing tool', text: HOME_DEFINITION.contrast },
    ],
  },
  {
    path: '/contact',
    title: 'Contact Loraloop',
    description: 'Questions about Loraloop, plans or a demo for your team or agency? Get in touch with the Loraloop team.',
    h1: 'Contact Loraloop',
    summary: 'Get in touch about plans, demos, agency partnerships or support.',
  },
  {
    path: '/terms',
    title: 'Terms of Service',
    description: 'The terms that govern your use of Loraloop: the platform, website, AI agents, APIs and related services.',
    h1: 'Terms of Service',
    summary: 'The terms of service for the Loraloop platform, website, AI agents and APIs.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'How Loraloop collects, uses, stores and protects your personal data, and the choices you have.',
    h1: 'Privacy Policy',
    summary: 'How Loraloop collects, uses, stores and protects personal data.',
  },
  {
    path: '/data-deletion',
    title: 'User Data Deletion',
    description: 'How to delete your Loraloop account and data, including data from connected Meta and Facebook accounts.',
    h1: 'User Data Deletion',
    summary: 'How to request deletion of your Loraloop account and data, including data from connected Meta and Facebook accounts.',
  },
];
