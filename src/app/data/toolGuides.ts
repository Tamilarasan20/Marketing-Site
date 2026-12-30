import type { ToolCategory } from './toolsData';

/** Help shown under each free tool, by the kind of work it does. */
export interface ToolGuide {
  /** What to type in for a useful result. */
  give: string[];
  /** What to look at before using the result. */
  check: string[];
  /** Blog posts on the same job (slugs). */
  posts: string[];
}

export const TOOL_GUIDES: Record<ToolCategory, ToolGuide> = {
  Writing: {
    give: ['Who will read it and what they already know', 'The one point they should remember', 'The length and tone you want, with a sample if you have one'],
    check: ['Every fact, name and number: an AI tool can get them wrong', 'Any sentence you would never say yourself'],
    posts: ['ai-content-velocity-scale-seo-quality', 'ai-content-refresh-strategy-how-to-update-old-blogs-for-seo-and-ai-search', 'chatgpt-vs-claude-vs-gemini-for-marketing-which-ai-should-you-use-in-2026'],
  },
  Blog: {
    give: ['The question the reader typed into Google or asked an AI', 'What you know that other articles on the topic leave out', 'The product or page the article should lead to'],
    check: ['The first paragraph answers the question on its own', 'Each claim has a source or comes from your own work', 'Headings read like questions people really ask'],
    posts: ['ai-blog-writing-workflow-for-seo-and-geo-from-brief-to-published-article', 'answer-engine-optimization-aeo-guide', 'geo-content-calendar-2026'],
  },
  SEO: {
    give: ['The exact page the text is for and what it sells or explains', 'The main search phrase, in your customer’s words', 'One thing that makes the page different'],
    check: ['A title stays near 60 characters and a description near 160', 'The text says only what is really on the page', 'No two pages on your site use the same title'],
    posts: ['what-is-ai-seo', 'schema-markup-for-ai-search-guide', 'aeo-vs-seo-vs-geo-2026'],
  },
  Product: {
    give: ['Size, material, colors and what is in the box', 'Who buys it and the problem it solves', 'Words from your best customer reviews'],
    check: ['Sizes, materials and claims match the real product', 'Health, safety and “best” claims are ones you can prove', 'The first line says what the product is'],
    posts: ['ai-product-description-generator-how-ecommerce-brands-should-use-it-safely', 'geo-for-ecommerce-ai-shopping-assistants', 'ai-for-shopify-marketing-product-campaigns-emails-ads-and-social-content'],
  },
  Video: {
    give: ['The length and where it will be posted', 'What happens in the first three seconds', 'What the viewer should do at the end'],
    check: ['Read it aloud with a timer', 'The product is on screen early', 'It still makes sense with the sound off'],
    posts: ['ai-for-tiktok-instagram-reels-and-youtube-shorts-better-hooks-and-scripts', 'ai-ugc-video-scripts-how-brands-can-create-better-short-form-content-briefs', 'multimodal-seo-images-video-audio-ai-search'],
  },
  'Social Media': {
    give: ['The network, because each one reads differently', 'The offer, story or photo behind the post', 'Two posts of yours that did well'],
    check: ['The first line makes sense before “see more”', 'Tags, dates and prices are right', 'It sounds like your brand, not like every other post'],
    posts: ['ai-social-media-manager-small-business', 'social-media-marketing-for-small-business', 'creator-ugc-partnerships-dtc-brands'],
  },
  Email: {
    give: ['Who gets it and what they did last: bought, signed up or went quiet', 'The one action you want', 'The offer and the day it ends'],
    check: ['Names, links and dates work in a test email to yourself', 'The subject line matches what is inside', 'Marketing emails include a way to unsubscribe'],
    posts: ['email-marketing-strategy', 'ai-email-marketing-for-small-businesses-campaigns-newsletters-and-flows', 'after-black-friday-retention-plan-shopify'],
  },
  Advertising: {
    give: ['The product, the price and the offer', 'Who should see the ad and what stops them from buying', 'An ad of yours that worked, if you have one'],
    check: ['The text fits the length limits in your ad account', 'The landing page repeats the same promise', 'Test several angles, not several wordings of one angle'],
    posts: ['ai-generated-ad-copy-best-practices', 'meta-ads-creative-testing-framework-2026', 'best-ai-agents-meta-google-ads-ecommerce'],
  },
  Copywriting: {
    give: ['The reader’s problem in their own words', 'What changes for them after they buy', 'Proof: a review, a number or a guarantee'],
    check: ['Benefits come before features', 'Every promise is one you can keep', 'A stranger understands it in five seconds'],
    posts: ['ad-to-landing-page-message-match', 'ai-generated-ad-copy-best-practices', 'find-new-ad-angles-when-winners-stop-working'],
  },
  Business: {
    give: ['What you sell, to whom and at what price', 'What customers ask or complain about most', 'Your team size and budget, so the plan is realistic'],
    check: ['The plan fits the hours you really have', 'Facts about your market come from a source you trust', 'There is one next step you can take this week'],
    posts: ['which-marketing-channels-small-business-prioritize', 'small-business-marketing-ideas', 'why-founders-need-ai-marketing-team'],
  },
  'AI Analytics': {
    give: ['Your real numbers or text, pasted in', 'The period and channel they come from', 'The decision you want to make'],
    check: ['The tool sees only what you paste in, not your live accounts', 'Treat a forecast or score as an opinion, not a measurement', 'Compare it with your own reports before you move budget'],
    posts: ['how-to-measure-geo-ai-citations-referral-traffic', 'best-marketing-reporting-tools-small-teams-2026', 'competitor-ad-research-meta-ad-library'],
  },
  Professional: {
    give: ['The role, company or person it is for', 'Two or three results you can describe with facts', 'The tone: formal, friendly or short'],
    check: ['Names, dates and job titles are right', 'It says nothing about you that is not true', 'Private details are left out'],
    posts: ['how-to-use-ai-for-lead-generation-through-content-seo-and-social', 'chatgpt-vs-claude-vs-gemini-for-marketing-which-ai-should-you-use-in-2026', 'ai-marketing-employee-vs-hiring-marketer-cost'],
  },
};
