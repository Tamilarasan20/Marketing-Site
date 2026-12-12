import { HOME_DEFINITION, HOME_FAQ } from './homeContent';

/**
 * Copy for the Lora product page (/lora). Read by the React page and prerender.mjs, so the HTML
 * crawlers and AI answer engines see matches what visitors see. The sections are the home page's.
 */

export const LORA_PATH = '/lora';
export const LORA_TITLE = 'Lora: AI Marketer for Ads, Social, SEO and Email';
export const LORA_DESCRIPTION =
  'Lora is the AI marketer that runs your social, ads, AEO, SEO and email. Use her in Loraloop or inside Claude, ChatGPT and your own AI. You approve every move.';

/** Dark part, then the soft grey part. */
export const LORA_H1: [string, string] = ['Meet Lora, your AI marketer.', 'She runs social, ads, AEO, SEO and email. You approve every move.'];

export const LORA_LEAD =
  'Work with Lora in Loraloop, or ask her from the AI you already use. She plans the week, drafts the work, then waits for your OK.';

export const LORA_DEFINITION: typeof HOME_DEFINITION = {
  ...HOME_DEFINITION,
  question: 'What is Lora?',
  answer:
    'Lora is the AI marketer from Loraloop. She plans your marketing, hands each job to a specialist agent on her team, and brings the finished work back for your approval. You can talk to her in the Loraloop app, or connect Loraloop to your own AI and ask from there.',
};

export const LORA_FAQ: typeof HOME_FAQ = [
  {
    q: 'Can I use Lora inside my own AI?',
    a: 'Yes. Connect Loraloop to Claude, ChatGPT, Grok, Muse or any AI tool that accepts a custom MCP connector, then ask for what you need there. Some of those tools need a paid plan to add a connector.',
  },
  ...HOME_FAQ,
];
