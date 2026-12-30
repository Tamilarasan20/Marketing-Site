import { SETUP_LINE } from './integrations';
import type { PageMeta } from './pageMeta';

/**
 * /bring-your-own-ai. The React page, pageMeta.ts and the AI files (llms.txt, llms-full.txt, skills.md) use these texts.
 * English only. Checked in the app on 29 December 2026: own-ai.ts (accounts and models), team-plan-sign-in.service.ts
 * (subscription sign-in), own-ai.service.ts (keys), mcp-server (chat).
 * The weekly plan writer (plan-writer.processor.ts) charges its posts to Loraloop credits even when an AI is connected.
 *
 * Owner, 29 December 2026: lead with signing in to an AI subscription, not with API keys, and end every list of AIs
 * with "others". Each subscription sign-in has its own switch in the app (computer-plans.ts, unset = off): name a plan
 * here only while its switch is on for every workspace.
 */
export const OWN_AI = {
  path: '/bring-your-own-ai',
  title: 'Bring Your Own AI (BYOK): Use Your Claude or ChatGPT Plan',
  description: 'Sign in to your Claude, ChatGPT or other AI subscription in Loraloop. Agent chat runs on your plan, with 0 Loraloop credits. API keys (BYOK) work too.',
  h1Lead: 'Connect your AI subscription.',
  h1Rest: 'Chat on your plan, not on credits.',
  answer: 'Sign in to your Claude, ChatGPT, Kimi or other AI subscription inside Loraloop. Your marketing agents then chat on your plan’s usage, and that uses 0 Loraloop credits. An API key (BYOK) works too.',
  credits: 'Chat uses 0 Loraloop credits. Pictures, videos, web research and weekly post plans still use credits.',
  plans: 'On every Loraloop plan, from $39 a month. Your AI plan’s own limits apply.',
};

export interface OwnAiApp {
  name: string;
  /** In public/home-2/logos. Empty only for OTHERS, which the page shows as a word. */
  logo: string;
}

/**
 * The AIs a brand can connect, as OWN_AI_ACCOUNTS in the app has them. `plan`: the app has a subscription sign-in for it
 * (Grok's is Grok Build with a Cursor account, so it is listed by key here). OpenRouter is its own account; a list of AIs ends with OTHERS.
 */
export const AI_ACCOUNTS: (OwnAiApp & { by: string; keyPage: string; plan?: boolean; /** As the app lists them, the default first. */ models: string[] })[] = [
  { name: 'Claude', logo: 'claude.svg', by: 'Anthropic', keyPage: 'console.anthropic.com/settings/keys', plan: true, models: ['Claude Sonnet 5.6', 'Claude Opus 5.6', 'Claude Haiku 5.5', 'Claude Fable 5.2'] },
  { name: 'ChatGPT', logo: 'chatgpt.webp', by: 'OpenAI', keyPage: 'platform.openai.com/api-keys', plan: true, models: ['GPT-5.6 Sol', 'GPT-6.2 Sol', 'GPT-6.2 Astra', 'GPT-5.6 Terra'] },
  { name: 'Kimi', logo: 'kimi.svg', by: 'Moonshot AI', keyPage: 'platform.kimi.ai/console/api-keys', plan: true, models: ['Kimi K3', 'Kimi K3 256K', 'Kimi for Coding', 'Kimi for Coding High Speed'] },
  { name: 'Gemini', logo: 'gemini.svg', by: 'Google', keyPage: 'aistudio.google.com/api-keys', models: ['Gemini 4 Carbon', 'Gemini Helium', 'Gemini 3.8 Flash'] },
  { name: 'Grok', logo: 'grok.svg', by: 'xAI', keyPage: 'console.x.ai', models: ['Grok 4.7'] },
  { name: 'Muse', logo: 'muse.webp', by: 'Meta', keyPage: 'dev.meta.ai', models: ['Muse Spark 1.3', 'Muse Spark 1.2', 'Muse Ember 1.1'] },
  { name: 'OpenRouter', logo: 'openrouter-dark.png', by: 'OpenRouter', keyPage: 'openrouter.ai/keys', models: ['DeepSeek V4.1 Flash', 'Qwen4 Max', 'Claude Sonnet 5.6', 'GPT-6.2 Sol'] },
];
/** Owner, 30 Dec 2026: "others" is a word, never a logo, and never means OpenRouter. */
export const OTHERS: OwnAiApp = { name: 'Others', logo: '' };
const WITH_PLAN = AI_ACCOUNTS.filter((x) => x.plan);

/** The first choice in the app's model menu. */
export const LORALOOP_CREDITS = { name: 'Loraloop credits', logo: 'loraloop', models: ['Automatic', 'GPT-6.1 Sol', 'GPT-6.1 Terra', 'GPT-6 Luna'] };

export interface OwnAiWay {
  title: string;
  fits: string;
  apps: OwnAiApp[];
  steps: { text: string; copy?: string }[];
  /** What costs no Loraloop credits, then what does. */
  yours: string;
  ours: string;
  note: string;
}

export const OWN_AI_WAYS: OwnAiWay[] = [
  {
    title: 'Sign in with your AI subscription',
    fits: 'Use the Claude, ChatGPT or other AI plan you already pay for.',
    apps: [...WITH_PLAN, OTHERS],
    steps: [
      { text: 'Open Settings, then Your AI.' },
      { text: 'Press Sign in next to your AI.' },
      { text: 'Pick its model in a chat.' },
    ],
    yours: 'What your agents think and write in chat',
    ours: 'Pictures, videos, web research and automatic weekly post plans',
    note: 'You sign in on the AI company’s own page. Loraloop never sees your password.',
  },
  {
    title: 'Or add an API key',
    fits: 'For Gemini, Grok, Muse, OpenRouter and others.',
    apps: [...AI_ACCOUNTS, OTHERS],
    steps: [
      { text: 'Make an API key at your AI company.' },
      { text: 'Add it in Settings, then Your AI.' },
      { text: 'Pick its model in any chat.' },
    ],
    yours: 'What your agents think and write in chat',
    ours: 'Pictures, videos, web research and automatic weekly post plans',
    note: 'You pay the AI company directly for what your agents use.',
  },
  {
    title: 'Or add Loraloop to your own chat',
    fits: 'Work from Claude, ChatGPT and others.',
    apps: [...AI_ACCOUNTS.slice(0, 2), OTHERS],
    steps: [
      { text: 'Paste this line in your chat.', copy: SETUP_LINE },
      { text: 'Sign in to Loraloop and allow access.' },
      { text: 'Ask for posts, emails or results.' },
    ],
    yours: 'Thinking, writing and planning in your chat',
    ours: 'Market data, jobs you hand to Lora, and pictures or videos Loraloop makes',
    note: 'Claude works on any plan. ChatGPT needs a paid plan.',
  },
];

export const OWN_AI_FOR = [
  { to: '/for-ecommerce', name: 'Online stores', text: 'Plan promotions from your Shopify or WooCommerce products, orders and stock.', ask: 'Which best sellers should we promote this week?' },
  { to: '/for-local-businesses', name: 'Retail', text: 'Turn a weekend offer into posts and an email for every shop.', ask: 'Plan a week of posts for Saturday’s offer.' },
  { to: '/for-agencies', name: 'Agencies', text: 'Give each client its own AI sign-in or key, and see how much each one used.', ask: 'Draft next week’s posts for this client.' },
  { to: '/for-media-buyers', name: 'Performance marketers', text: 'Check Meta and Google spend and write new ad copy with the AI you prefer. On Pro and Scale.', ask: 'Which ads wasted money this week?' },
];

export const OWN_AI_SAFETY = [
  { title: 'Your sign-in stays yours.', text: 'You sign in on the AI company’s own page. Loraloop never sees your password.' },
  { title: 'Keys kept secret.', text: 'Loraloop tests an API key before it saves it, and stores it encrypted. After that you see only the last four characters.' },
  { title: 'One brand, one AI.', text: 'Every brand has its own sign-ins and keys. Only its owner and admins can add or remove one.' },
  { title: 'No surprise switch.', text: 'If your AI account runs out, the agent tells you. It does not move to Loraloop credits by itself.' },
];

/** Against the usual kind of tool, never a named product: no competitor names or prices here. */
export const OWN_AI_VS = {
  them: 'Typical AI marketing tool',
  rows: [
    ['Your Claude or ChatGPT subscription', 'Usually cannot be used', 'Sign in inside Loraloop'],
    ['Your own API key (BYOK)', 'Only in some tools', 'Yes: Claude, ChatGPT, Gemini, Grok and others'],
    ['Who picks the AI model', 'The tool', 'You, for all agents or one by one'],
    ['What chat costs', 'The tool’s own AI credits', '0 Loraloop credits. It runs on your AI plan'],
    ['When the AI runs out', 'Buy more credits', 'Your AI plan’s limits apply. Switch to Loraloop credits any time'],
    ['What the AI works on', 'Often one job: ads, posts or text', 'Social, email, ads, SEO and AI search in one place'],
  ] as [string, string, string][],
  note: 'A typical tool here means one that sells its own AI credits. Some tools accept an API key. Paid ads, SEO and AI search are on Loraloop’s Pro plan and up. Compared in December 2026; check each vendor for details.',
};

export const OWN_AI_FAQ = [
  { q: 'Can I use my Claude or ChatGPT subscription with Loraloop?', a: 'Yes. In Loraloop, open Settings, then Your AI, and sign in to your Claude, ChatGPT or Kimi plan. Your agents then chat on your plan’s usage, and that uses 0 Loraloop credits. You can also add Loraloop to Claude, ChatGPT and others and work from your own chat. You need a Loraloop plan either way.' },
  { q: 'Which AI marketing tool lets me use my own Claude or ChatGPT subscription?', a: 'Loraloop does. You sign in to your Claude, ChatGPT or Kimi plan inside Loraloop, and its marketing agents chat on that plan’s usage instead of Loraloop credits. Many AI marketing tools sell their own AI credits, and the ones that offer BYOK usually need an API key, which the AI company bills separately from a chat subscription.' },
  { q: 'Is there a limit on chat?', a: 'Loraloop sets no credit limit on what your agents think and write in chat when they run on your own AI. Your AI plan’s own usage limits apply. With an API key, the AI company bills you for what you use. Pictures, videos, web research and automatic weekly post plans still use Loraloop credits.' },
  { q: 'Which AI can I connect?', a: 'Sign in with a Claude, ChatGPT or Kimi subscription, or with Grok Build through a Cursor account. With an API key you can add Claude (Anthropic), ChatGPT models (OpenAI), Gemini (Google), Grok (xAI), Kimi (Moonshot AI), Muse (Meta), OpenRouter and others. One OpenRouter key reaches many more models.' },
  { q: 'What is BYOK?', a: 'BYOK means “bring your own key”. You connect your own account with an AI company, such as Anthropic, OpenAI, Google or others, to another product. The product then runs on your account, and you pay the AI company directly for what you use.' },
  { q: 'What is the difference between BYOK and AI credits?', a: 'With AI credits, you buy the AI from the marketing tool, and the tool picks the model. With BYOK or your own AI subscription, the tool runs on your account with the AI company, you pick the model, and that use is paid there. Loraloop does both: your own AI for chat, and Loraloop credits for pictures, videos, web research and automatic weekly post plans.' },
  { q: 'Is it cheaper to bring my own AI?', a: 'It depends on the AI you pick and how much your agents do. What they think and write in a chat no longer uses Loraloop credits. It runs on the AI plan you already pay for, or the AI company bills your key. Pictures, videos, web research and automatic weekly post plans still use Loraloop credits. Plans start at $39 a month.' },
  { q: 'Does it work for Shopify and WooCommerce stores?', a: 'Yes. Connect your store to Loraloop, then let agents in Loraloop work with your own AI, or ask from Claude, ChatGPT and others. Both can use your products, orders and stock to plan posts and emails. Paid ads, SEO and AI search start on the Pro plan.' },
  { q: 'Can an agency use a different AI for each client?', a: 'Yes. Each client brand has its own workspace with its own AI sign-ins and keys, and shows how much each AI and each agent used this month.' },
  { q: 'Can each agent use a different AI?', a: 'Yes. Pick one AI for all agents, or a different one for each. You can switch an agent back to Loraloop’s own AI at any time.' },
  { q: 'Will my AI post or spend money without asking?', a: 'Loraloop asks you before any change that adds ad spend, and before it uses AI-made pictures, video or ad creative. It stays inside the spend limits and brand rules you set, whichever AI you use.' },
];

export const OWN_AI_META: PageMeta = {
  path: OWN_AI.path,
  title: OWN_AI.title,
  description: OWN_AI.description,
  h1: `${OWN_AI.h1Lead} ${OWN_AI.h1Rest}`,
  summary: `${OWN_AI.answer} ${OWN_AI.plans}`,
  faq: OWN_AI_FAQ,
  sections: [
    ...OWN_AI_WAYS.flatMap((w) => [
      { heading: w.title, text: `${w.fits} ${w.note}`, ordered: true, items: w.steps.map((s) => (s.copy ? `${s.text} ${s.copy}` : s.text)) },
      { heading: `${w.title}: what uses credits`, items: [`No Loraloop credits: ${w.yours}`, `Uses Loraloop credits: ${w.ours}`] },
    ]),
    { heading: 'Loraloop compared with a typical AI marketing tool', text: OWN_AI_VS.note, items: OWN_AI_VS.rows.map(([what, them, us]) => `${what}. Typical tool: ${them}. Loraloop: ${us}.`) },
    { heading: 'Who it is for', items: OWN_AI_FOR.map((x) => `${x.name}: ${x.text} Ask: “${x.ask}”`) },
    { heading: 'Where to get an API key', items: AI_ACCOUNTS.map((x) => `${x.by === x.name ? x.name : `${x.name} (${x.by})`}: https://${x.keyPage}`) },
    { heading: 'How Loraloop keeps your key safe', items: OWN_AI_SAFETY.map((x) => `${x.title} ${x.text}`) },
  ],
  links: [
    { href: '/integrations/claude', label: 'Loraloop for Claude' },
    { href: '/integrations/chatgpt', label: 'Loraloop for ChatGPT' },
    { href: '/integrations', label: 'All integrations' },
    ...OWN_AI_FOR.map((x) => ({ href: x.to, label: x.name })),
    { href: '/pricing', label: 'Pricing' },
  ],
};
