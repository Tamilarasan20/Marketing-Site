import { calculators } from './calculatorsData';
import { tools, type Tool } from './toolsData';

/**
 * The words on the AI tool pages, shared by AiToolPage and prerender.mjs.
 * These pages run no AI: people see an example, describe what they need and create it in Loraloop on a paid plan.
 */

export const isCalculator = (slug: string) => calculators.some((c) => c.slug === slug);

export const aiTools: Tool[] = tools.filter((t) => !isCalculator(t.slug));

export const TOOL_PRICE = 'Plans from $39 a month. Cancel anytime.';

export const TOOL_STEPS = [
  'Describe what you need in the box.',
  'Press Create it in Loraloop. Your request is copied for you.',
  'Sign up and pick a plan, then paste your request into Loraloop.',
];

export const toolDescription = (tool: Tool) => `${tool.description}. See a finished example, then create yours in Loraloop.`;

/** The request people paste into Loraloop or their own AI. */
export const toolPrompt = (tool: Tool, details: string) =>
  `Help me with this: ${tool.name}. ${tool.description}.\n\nWhat I need:\n${details.trim()}\n\nAsk me if something important is missing. Do not make up facts, prices, reviews or results.`;

export const toolFaq = (tool: Tool) => [
  { q: `Is the ${tool.name} free?`, a: 'The example and the prompt are free. Creating it in Loraloop needs a plan, from $39 a month. You can cancel anytime.' },
  { q: 'Can I use my own AI instead?', a: 'Yes. Fill in the box, press Copy prompt and paste it into Claude, ChatGPT, Gemini or others.' },
  { q: 'What else does Loraloop do?', a: 'It plans, writes and publishes posts, articles, emails and ads for your brand. You approve everything first.' },
];
