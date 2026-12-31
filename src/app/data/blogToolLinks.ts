import type { BlogPost } from './blogData';

/** One link per post to a free tool, right after the step it helps with. */
interface ToolLink {
  /** Tool slug from toolsData.ts. */
  slug: string;
  /** How the section before it starts: its text, or its first item. */
  after: string;
  /** One line that contains `link` word for word. */
  text: string;
  link: string;
}

const AEO = { slug: 'aeo-checker', link: 'free AEO checker' };
const SCHEMA = { slug: 'schema-markup-generator', link: 'free schema markup generator' };
const ROBOTS = { slug: 'robots-txt-tester', link: 'free robots.txt tester' };
const UTM = { slug: 'utm-builder', link: 'free UTM link builder' };

const TOOL_LINKS: Record<string, ToolLink> = {
  // AEO checker
  'what-is-aeo-answer-engine-optimization': { ...AEO, after: 'Use exact question phrases as headings', text: 'To see how a page you already have does on these points, run it through our free AEO checker.' },
  'answer-engine-optimization-aeo-guide': { ...AEO, after: 'The single highest-impact move is the answer-first pattern', text: 'Not sure where to start? Our free AEO checker reads one of your pages and lists what to fix first.' },
  'ai-visibility-audit-how-to': { ...AEO, after: 'Confirm your site carries Organization', text: 'Our free AEO checker shows which schema it finds on a page, and whether AI bots can read that page at all.' },
  'aeo-vs-seo-vs-geo-2026': { ...AEO, after: 'Write answer-first: lead every section', text: 'You can check the basics of any page, such as headings, schema and bot access, with our free AEO checker.' },
  'optimize-for-chatgpt-search-2026': { ...AEO, after: 'Describing your brand differently across pages', text: 'Our free AEO checker tells you whether a page blocks AI bots, hides its text behind JavaScript or lacks clear headings.' },
  'google-ai-overviews-optimization-2026': { ...AEO, after: 'Overviews prefer current sources', text: 'Before you rewrite a page, run it through our free AEO checker to see which of these points it already covers.' },
  'what-is-ai-seo': { ...AEO, after: 'State clearly on your homepage what you are', text: 'To see how easy one of your pages is to quote, try our free AEO checker.' },
  'best-aeo-tools-online-stores': { ...AEO, after: 'Small store, nobody to write the fixes', text: 'Before you pay for any tool, check that AI can read your product pages. Our free AEO checker does that one page at a time. It does not track mentions, as the tools below do.' },
  'get-new-customers-shopify-without-discounts': { ...AEO, after: 'Connect the Google & YouTube app', text: 'To check whether AI assistants can read a product page, use our free AEO checker.' },
  // Schema markup generator
  'schema-markup-for-ai-search-guide': { ...SCHEMA, after: 'If you use a CMS, enable a schema plugin', text: 'For FAQ, Product and Article markup, our free schema markup generator writes the JSON-LD from a short form.' },
  'how-to-get-brand-mentioned-chatgpt-perplexity-gemini': { ...SCHEMA, after: 'Add Organization, Product, FAQPage, and Article schema', text: 'You can make the Product, FAQ and Article code with our free schema markup generator.' },
  'geo-for-ecommerce-ai-shopping-assistants': { ...SCHEMA, after: 'Mark up product pages with Product, Offer', text: 'If your store does not add this for you, our free schema markup generator makes the product and price code to paste in. Add ratings only from real reviews on the page.' },
  // Robots.txt tester
  'llms-txt-explained-2026': { ...ROBOTS, after: 'In short: robots.txt is a bouncer', text: 'To see which AI bots your own file lets in, paste it into our free robots.txt tester.' },
  'how-to-get-saas-recommended-by-chatgpt': { ...ROBOTS, after: 'Check robots.txt for each user agent separately', text: 'Our free robots.txt tester shows whether OAI-SearchBot, GPTBot and others are allowed, and which line decides it.' },
  'perplexity-seo-get-cited-recommended': { ...ROBOTS, after: 'Define your brand as a clear entity', text: 'Also make sure PerplexityBot is allowed to read your site. Our free robots.txt tester shows if it is blocked.' },
  // UTM link builder
  'which-marketing-channels-small-business-prioritize': { ...UTM, after: 'Week 1: set up tracking first', text: 'For the links in week 1, our free UTM link builder adds the tags and keeps the names tidy.' },
  'how-to-write-marketing-strategy-with-ai': { ...UTM, after: 'Week 1: tracking in place', text: 'Our free UTM link builder makes the tagged links for week 1.' },
  'marketing-automation-mistakes-small-business': { ...UTM, after: 'Automations that run without conversion tracking', text: 'You can tag those links with our free UTM link builder.' },
};

/** Adds the post's tool link. Stops the build if the section it follows was rewritten, so a link is never lost unseen. */
export function withToolLink(post: BlogPost): BlogPost {
  const tool = TOOL_LINKS[post.slug];
  if (!tool) return post;
  const at = post.content.findIndex((s) => {
    const first = 'text' in s ? s.text : 'items' in s ? s.items[0] : 'rows' in s ? s.rows[0]?.[0] : undefined;
    return typeof first === 'string' && first.startsWith(tool.after);
  });
  if (at < 0) throw new Error(`blogToolLinks.ts: "${post.slug}" has no section that starts with "${tool.after}"`);
  const { slug, text, link } = tool;
  return { ...post, content: [...post.content.slice(0, at + 1), { type: 'tool', slug, text, link }, ...post.content.slice(at + 1)] };
}
