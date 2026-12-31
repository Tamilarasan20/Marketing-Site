import type { BlogPost, ContentSection } from './blogData';

// Detailed guides for online stores (December 31, 2026): ids 402-407.
// Topics picked by US search volume (Serpstat via Treg, Dec 31 2026) among subjects no other post covers.
// Facts were read on the official pages listed under "Sources" in each post. Worked examples are labelled as examples.
// App pictures are the ones the Docs use (public/docs/img) and show a sample brand.
const publishDate = 'December 31, 2026';

const screen = (name: string, height: number, alt: string, caption: string): ContentSection =>
  ({ type: 'image', src: `/docs/img/${name}.webp`, alt, caption, width: 2160, height });

type Draft = Omit<BlogPost, 'date' | 'imageIndex' | 'tableOfContents'>;

const publish = (post: Draft): BlogPost => ({
  ...post,
  date: publishDate,
  imageIndex: post.id,
  tableOfContents: post.content.flatMap((s) => (s.type === 'heading' ? [s.text] : s.type === 'faq' ? ['Frequently Asked Questions'] : [])),
});

const drafts: Draft[] = [
  // "agentic commerce"
  {
    id: 402,
    slug: 'agentic-commerce-guide-online-stores',
    title: 'Agentic Commerce: What It Is and How to Get Your Store Ready',
    seoTitle: 'Agentic Commerce Explained: A Guide for Online Stores',
    description: 'What agentic commerce is, how buying through ChatGPT, Google and Copilot works for stores today, and a checklist to get your products found by AI agents.',
    category: 'Business',
    content: [
      { type: 'paragraph', text: 'Shoppers used to search, open ten tabs and compare. Now many of them describe what they want to an AI app and get a short list back. In some cases they can pay without leaving the chat. This guide explains what that means for a store, what works today, and what to fix first.' },
      { type: 'callout', text: 'Quick answer: Agentic commerce is online shopping where an AI agent helps a person find, compare and sometimes buy products. To be ready, a store needs complete and accurate product data, pages that AI search bots can read, clear shipping and return policies, and real reviews. On Shopify, eligible stores can already appear in ChatGPT, Google AI Mode, Gemini, Microsoft Copilot and Meta AI.' },

      { type: 'heading', text: 'What Is Agentic Commerce?' },
      { type: 'paragraph', text: 'Shopify describes agentic commerce as the next step of online shopping, where AI agents help people browse and shop. The word "agent" matters. A search engine returns pages. An agent works on a task: "find a waterproof jacket under $150 that arrives by Friday".' },
      { type: 'paragraph', text: 'There are three levels, and most stores should think about them in this order.' },
      { type: 'table', headers: ['Level', 'What the AI does', 'What your store needs'], rows: [
        ['1. Discovery', 'Names your product in an answer', 'Readable pages, clear facts, mentions on other sites'],
        ['2. Comparison', 'Weighs you against other products', 'Complete product data, price, stock, reviews, policies'],
        ['3. Checkout', 'Starts or completes the purchase', 'A connected catalog and a supported checkout'],
      ] },
      { type: 'paragraph', text: 'If you are missing at level 1, checkout inside a chat does nothing for you. Start with being found.' },

      { type: 'heading', text: 'How Buying Through AI Works Today' },
      { type: 'paragraph', text: 'This area changes quickly. The table shows what Shopify published on November 30, 2026. Check your own admin before you plan around it.' },
      { type: 'table', headers: ['Where people shop', 'How the purchase finishes', 'Limits to know'], rows: [
        ['ChatGPT', 'Some purchases finish in the chat. For others, your own checkout opens in the in-app browser or a new tab', 'On by default for eligible Shopify stores that sell to US buyers'],
        ['Google AI Mode and Gemini', 'Agentic checkout where it is available', 'Needs a linked Google Merchant Center account; rolling out to buyers in the US, Canada and Australia'],
        ['Microsoft Copilot', 'Agentic checkout where it is active', 'On by default for eligible stores that sell to US buyers'],
        ['Meta AI', 'Agentic checkout where it is active', 'Eligible stores, customers in supported countries'],
      ] },
      { type: 'paragraph', text: 'Shopify also says that bundles, customizable products and subscription-only purchases are left out of agentic checkout on Google, Copilot and Meta. If those are your main products, treat AI as a way to be discovered and make sure your own checkout is quick.' },

      { type: 'subheading', text: 'What about UCP?' },
      { type: 'paragraph', text: 'UCP stands for Universal Commerce Protocol. Google announced it on January 11, 2026 as an open standard that lets AI agents and stores work together from discovery to support after the sale. It was developed with Shopify, Etsy, Wayfair, Target and Walmart. A small store does not need to build anything with it by hand. Your store platform or payment provider does that work.' },

      { type: 'heading', text: 'How AI Apps Choose Which Products to Show' },
      { type: 'paragraph', text: 'No company publishes its full method, but OpenAI explains the main points for ChatGPT.' },
      { type: 'list', items: [
        'Product results are not ads. OpenAI says ads are separate from product results.',
        'Products are chosen when they look relevant to what the person asked for.',
        'ChatGPT uses structured data such as price and product description, from sellers and from other providers.',
        'Sellers of the same item are ranked on things like availability, price, quality, and whether they make the product or are its main seller.',
      ] },
      { type: 'paragraph', text: 'Google gives similar advice for its AI features. A page must be indexed and allowed to show a snippet. Google also says a Merchant Center feed can help products appear in AI answers and in normal results.' },

      { type: 'heading', text: 'The Agentic Commerce Checklist for Stores' },
      { type: 'subheading', text: '1. Let the right bots in' },
      { type: 'paragraph', text: 'OpenAI uses separate bots for separate jobs. OAI-SearchBot decides whether your site can be shown in ChatGPT search answers. GPTBot collects content that may be used for training. You can block one and allow the other. If you block OAI-SearchBot, your site will not be shown in ChatGPT search answers.' },
      { type: 'tool', slug: 'robots-txt-tester', link: 'free robots.txt tester', text: 'Paste your file into our free robots.txt tester to see which AI bots it lets in and which line decides it.' },

      { type: 'subheading', text: '2. Complete your product data' },
      { type: 'paragraph', text: 'An agent cannot recommend what it cannot confirm. If a shopper asks for "machine washable" and your page does not say it, you lose to a store that does. For every important product, fill in:' },
      { type: 'list', items: [
        'A title that says what it is: brand, product type, main feature, size or color',
        'Price, currency and stock status that match your real checkout',
        'Size, weight, material, care and compatibility',
        'Barcode (GTIN) or part number, and the brand name',
        'Who it is for, and who it is not for',
        'Several clear photos, including one that shows scale',
      ] },
      { type: 'tool', slug: 'schema-markup-generator', link: 'free schema markup generator', text: 'If your theme does not add Product markup, our free schema markup generator writes it from a short form.' },

      { type: 'subheading', text: '3. Write product pages that answer questions' },
      { type: 'table', headers: ['Weak', 'Strong'], rows: [
        ['"Premium quality jacket for every adventure"', '"Waterproof shell jacket, 10,000 mm rating, 410 g, packs into its own pocket"'],
        ['"Fast shipping"', '"Ships from Ohio in 1 working day. US delivery in 3 to 5 days"'],
        ['"Fits true to size"', '"Model is 5 ft 9 and wears M. Between sizes? Choose the larger one"'],
      ] },
      { type: 'paragraph', text: 'These lines are examples. Use your own real numbers, because a wrong one leads to returns and lost trust.' },

      { type: 'subheading', text: '4. Publish clear policies' },
      { type: 'paragraph', text: 'Shopify asks for completed terms, a privacy policy and a return and refund policy before a store can use agentic checkout. Even without that rule, write them in plain words and put shipping cost, delivery time and the return window on the product page as well.' },

      { type: 'subheading', text: '5. Earn proof on other sites' },
      { type: 'paragraph', text: 'AI apps read more than your store. Reviews, buying guides, forum threads and videos all shape the answer. Ask happy customers for honest reviews, send samples to reviewers who disclose them, and correct wrong facts about your brand where you find them.' },

      { type: 'heading', text: 'How to Check if AI Recommends You' },
      { type: 'numbered-list', items: [
        'Write 10 questions a buyer would ask before they know your brand, such as "best gift for a coffee lover under $50".',
        'Ask each one in ChatGPT, Gemini, Claude, Perplexity and others, with web search on.',
        'Note whether you are named, who is named instead and which sites the answer used.',
        'Fix the gap: a missing page, a missing fact, or a review site where you do not appear.',
        'Repeat every week. One answer can change by luck, so watch the trend.',
      ] },
      screen('aeo', 1350, 'Loraloop AI answers page showing how often Claude, ChatGPT, Grok, Muse and Gemini name a sample coffee brand, and which competitors are named instead', 'The AI answers check in Loraloop, shown with a sample brand. It lists who is named instead of you and which sites the AI used.'),
      { type: 'tool', slug: 'aeo-checker', link: 'free AEO checker', text: 'To check one product page first, use our free AEO checker. It shows whether AI can read the page and what is missing.' },

      { type: 'heading', text: 'A 30-Day Plan' },
      { type: 'table', headers: ['Week', 'Do this', 'You are done when'], rows: [
        ['1', 'Check bots, indexing and your sales channel settings', 'Your top 10 pages are readable and indexed'],
        ['2', 'Complete the data for your 20 best sellers', 'No important field is empty'],
        ['3', 'Rewrite the top 5 product pages and your policies', 'Each page answers the 5 questions support gets most'],
        ['4', 'Run the 10-question check and publish one buying guide', 'You have a first score to compare with next month'],
      ] },

      { type: 'heading', text: 'Mistakes to Avoid' },
      { type: 'list', items: [
        'Waiting for AI checkout to be "finished". The product data work also helps normal search and ads.',
        'Marking up reviews or prices that are not on the page.',
        'Blocking every AI bot by accident with one broad rule.',
        'Paying for special AI files. Google says you do not need new AI text files or special markup to appear in its AI features.',
        'Trusting a promise of a fixed place in AI answers. Nobody can sell that.',
      ] },

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'Loraloop asks Claude, ChatGPT, Grok, Muse and Gemini the questions your buyers ask and shows where you are missing. Sophie, the teammate for AEO and SEO, then writes the page or article that closes the gap. You approve it before it is published. AI answer checks and articles are part of Pro and Scale.' },

      { type: 'faq', items: [
        { q: 'What is agentic commerce in simple words?', a: 'It is shopping where an AI agent does part of the work. The agent can find products, compare them and, in some apps, complete the purchase after the shopper agrees.' },
        { q: 'Can people buy from my Shopify store inside ChatGPT?', a: 'Sometimes. Shopify says some purchases can finish in the chat for eligible stores that sell to US buyers. For other purchases, ChatGPT opens your own checkout.' },
        { q: 'Do I have to pay to appear in ChatGPT product results?', a: 'No. OpenAI says product results are not ads and that ads are kept separate from them.' },
        { q: 'What is the difference between ACP and UCP?', a: 'Both are standards that let AI agents buy from stores. ACP, the Agentic Commerce Protocol, came from OpenAI and Stripe in 2025. UCP, the Universal Commerce Protocol, was announced by Google in January 2026 with partners such as Shopify and Walmart.' },
        { q: 'Does agentic commerce replace my website?', a: 'No. AI apps read your site to learn about your products, and many purchases still finish in your own checkout.' },
        { q: 'What should a small store do first?', a: 'Check that search bots can read your best-selling pages, then complete the product data on them. Both steps are cheap and also help normal search.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Shopify: How agentic commerce works', url: 'https://www.shopify.com/blog/how-agentic-commerce-works' },
        { title: 'Google: New tech and tools for retailers in an agentic shopping era', url: 'https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/' },
        { title: 'OpenAI Help Center: Shopping results from ChatGPT search', url: 'https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search' },
        { title: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
        { title: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
      ] },
      { type: 'cta', text: 'See which AI apps name your store, who they name instead, and get the missing pages written for you to approve.' },
    ],
    relatedSlugs: ['geo-for-ecommerce-ai-shopping-assistants', 'best-aeo-tools-online-stores', 'shopify-seo-checklist', 'optimize-for-chatgpt-search-2026'],
    relatedTools: ['aeo-checker', 'robots-txt-tester', 'schema-markup-generator'],
  },

  // "shopify seo", "shopify seo checklist"
  {
    id: 403,
    slug: 'shopify-seo-checklist',
    title: 'Shopify SEO: The Complete Checklist for Google and AI Search',
    seoTitle: 'Shopify SEO Checklist for Google and AI Search',
    description: 'A step-by-step Shopify SEO checklist: what Shopify does for you, then titles, collections, product pages, structured data and getting named in AI answers.',
    category: 'Business',
    content: [
      { type: 'paragraph', text: 'Shopify takes care of a large part of technical SEO. That is good news, because the work that is left is the work that wins customers: choosing the right pages, writing them well and proving you can be trusted. This checklist goes in the order that pays back fastest.' },
      { type: 'callout', text: 'Quick answer: Shopify automatically creates your sitemap.xml, robots.txt and canonical tags, and adds your store name to title tags. You still need to connect Google Search Console, write unique titles and descriptions, build strong collection pages, answer buyer questions on product pages, compress images, redirect old URLs, and earn reviews and links.' },

      { type: 'heading', text: 'What Shopify Does for You, and What It Does Not' },
      { type: 'checklist', headers: ['SEO job', 'Shopify does it', 'You do it'], rows: [
        ['Create sitemap.xml', 'Yes', 'Submit it in Search Console'],
        ['Create robots.txt', 'Yes', 'Leave it alone in most cases'],
        ['Add canonical tags', 'Yes', 'No'],
        ['Turn on SSL (https)', 'Yes', 'No'],
        ['Add the store name to title tags', 'Yes', 'Write the rest of the title'],
        ['Product structured data', 'In themes that support it', 'Check that it is there'],
        ['Unique titles and descriptions', 'No', 'Yes'],
        ['Collection text and buying guides', 'No', 'Yes'],
        ['Image alt text', 'No', 'Yes'],
        ['Reviews and links from other sites', 'No', 'Yes'],
      ] },

      { type: 'heading', text: 'Part 1: Set Up (One Hour)' },
      { type: 'numbered-list', items: [
        'Connect your own domain and set it as the primary domain.',
        'Remove the store password. A store with a password page cannot be indexed.',
        'Add your domain to Google Search Console and submit yourdomain.com/sitemap.xml.',
        'Do the same in Bing Webmaster Tools. It takes a few minutes and Bing has its own audience.',
        'Set the home page title and description under Online Store > Preferences.',
        'Connect Google Merchant Center through the Google & YouTube app, so products can show in free listings.',
      ] },

      { type: 'heading', text: 'Part 2: Choose the Right Pages' },
      { type: 'paragraph', text: 'Most Shopify stores put all their effort into product pages. But a person who types "linen shirts for men" wants to see a range. That search belongs to a collection page.' },
      { type: 'table', headers: ['What people type', 'Best page', 'Example'], rows: [
        ['A product type', 'Collection', 'men\'s linen shirts'],
        ['A type plus a need', 'Narrow collection', 'non-iron linen shirts'],
        ['An exact product', 'Product page', 'brand + model + color'],
        ['A question', 'Blog post or guide', 'how to wash linen'],
        ['A comparison', 'Buying guide', 'linen vs cotton shirts'],
      ] },
      { type: 'numbered-list', items: [
        'List the 10 product types that bring you the most profit.',
        'Give each one its own collection. One main search per page.',
        'If two pages aim at the same search, merge them and redirect the weaker one.',
        'Delete or hide collections with one or two products unless people really search for them.',
      ] },

      { type: 'heading', text: 'Part 3: Titles, Descriptions and URLs' },
      { type: 'paragraph', text: 'Shopify recommends page titles of 60 characters or fewer (the field stops at 70) and descriptions of about 160 characters. Edit both in the "Search engine listing" section of each product, collection, page and post.' },
      { type: 'table', headers: ['Page', 'Title pattern', 'Example'], rows: [
        ['Collection', 'Product type + detail | Brand', 'Men\'s Linen Shirts, Relaxed Fit | Northline'],
        ['Product', 'Product + key feature + size or color | Brand', 'Washed Linen Shirt, Navy | Northline'],
        ['Guide', 'The question or promise', 'How to Wash Linen Without Shrinking It'],
      ] },
      { type: 'list', items: [
        'Write a different title for every page. Repeated titles make pages compete with each other.',
        'Put the words people search near the start.',
        'Keep URL handles short and readable. Do not change old ones without a reason.',
        'When you change or remove a URL, add a 301 redirect to the closest live page.',
      ] },

      { type: 'heading', text: 'Part 4: Collection Pages That Rank' },
      { type: 'numbered-list', items: [
        'Add 2 or 3 sentences at the top that say what is in the collection and who it is for.',
        'Put longer help under the products: how to choose, size advice, care and delivery.',
        'Link to related collections, such as "linen trousers" from "linen shirts".',
        'Add 3 to 5 real customer questions with short answers.',
        'Show price, stock and ratings on the product cards.',
      ] },
      { type: 'paragraph', text: 'Skip the 600-word block of filler at the bottom of the page. If a sentence does not help someone choose, remove it.' },

      { type: 'heading', text: 'Part 5: Product Pages That Answer Questions' },
      { type: 'paragraph', text: 'If you use the supplier\'s description, your page says the same thing as every other seller. Google asks whether content provides original information. For a store, that means things only you know.' },
      { type: 'list', items: [
        'Your own photos, including the product in use',
        'Measurements you took yourself',
        'What customers ask your support team, with the answers',
        'Who should not buy it, and what to choose instead',
        'Delivery time, delivery cost and return window, written on the page',
        'Honest reviews, including the average ones',
      ] },
      { type: 'tool', slug: 'aeo-checker', link: 'free AEO checker', text: 'Run your best-selling product through our free AEO checker. It shows whether Google and AI apps can read the page and what is missing.' },

      { type: 'heading', text: 'Part 6: Technical Checks' },
      { type: 'subheading', text: 'Structured data' },
      { type: 'paragraph', text: 'Google needs a product name, an image and an offer with a price and currency before a page can qualify for merchant listings. Availability, shipping, returns, brand and ratings are recommended. Test one product page with Google\'s Rich Results Test. If you find two sets of Product data, an app and your theme are both adding it, so turn one off.' },
      { type: 'tool', slug: 'schema-markup-generator', link: 'free schema markup generator', text: 'If nothing is found, our free schema markup generator writes the code from a short form.' },
      { type: 'subheading', text: 'Speed' },
      { type: 'list', items: [
        'Remove apps you do not use, then check that their code is gone from the theme too.',
        'Upload product images at a sensible size instead of straight from the camera.',
        'Keep one hero image on the home page instead of a slider.',
        'Test on a mid-range phone over mobile data, not on office Wi-Fi.',
      ] },
      { type: 'subheading', text: 'Robots.txt' },
      { type: 'paragraph', text: 'Shopify says the default file works for most stores. You can change it with a robots.txt.liquid template, but Shopify calls this an unsupported customization and its support team cannot help with it. A wrong line here can hide your whole store, so change it only for a clear reason.' },
      { type: 'tool', slug: 'robots-txt-tester', link: 'free robots.txt tester', text: 'Before you publish a change, paste the new file into our free robots.txt tester and check your product and collection addresses.' },

      { type: 'heading', text: 'Part 7: Get Named in AI Answers' },
      { type: 'paragraph', text: 'People now ask ChatGPT, Gemini, Claude, Perplexity and others what to buy. The basics are the same as for Google, with a few extra points.' },
      { type: 'list', items: [
        'Start each guide with the answer in two or three sentences.',
        'Use the question as the heading, in the words buyers use.',
        'Give exact facts: price, size, material, delivery time, country.',
        'Keep your brand name, description and policies the same everywhere.',
        'Check that your store is set up for AI channels in Shopify. Product data can reach ChatGPT through Shopify Catalog.',
      ] },
      { type: 'paragraph', text: 'You do not need a special file or secret markup for this. Google says so directly about its own AI features.' },

      { type: 'heading', text: 'Part 8: Content and Links' },
      { type: 'numbered-list', items: [
        'Write one buying guide for each main collection and link it to that collection.',
        'Turn the 10 most common support questions into short posts.',
        'Update old posts that lost visitors before you write new ones.',
        'Ask suppliers, partners and local press for a link where it makes sense for their readers.',
      ] },
      screen('article', 1440, 'Loraloop chat where Sophie delivers an article draft with a target keyword, an SEO score of 82 and a GEO score of 78', 'Sophie, the AEO and SEO teammate in Loraloop, with a sample article. It stays a draft until you approve it.'),

      { type: 'heading', text: 'What to Do First' },
      { type: 'table', headers: ['Your store', 'Start with'], rows: [
        ['New, no traffic', 'Parts 1 and 2, then three strong collections'],
        ['Traffic but few sales', 'Part 5: product pages, delivery and returns'],
        ['Traffic dropped', 'Search Console: find which pages lost clicks, then check redirects'],
        ['Hundreds of products', 'Fix the 20 that sell the most, then make a template for the rest'],
      ] },

      { type: 'heading', text: 'How to Measure It' },
      { type: 'list', items: [
        'Search Console: clicks and average position for each collection, without searches for your own brand name',
        'Shopify or Google Analytics: sales that started from organic search',
        'AI answers: how often your store is named for 10 buyer questions',
      ] },
      { type: 'paragraph', text: 'Check once a week and judge once a month. SEO changes often need weeks or months to show, and nobody can promise a position.' },

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'Ask Sophie which searches your store can win, and Loraloop writes the guide with a short answer at the top. It can publish to WordPress and Webflow. For a Shopify blog, copy the finished text into a new post. Articles and AI answer checks are part of Pro and Scale.' },

      { type: 'faq', items: [
        { q: 'Is Shopify good for SEO?', a: 'Yes. It creates the sitemap, robots.txt, canonical tags and SSL for you. Your results depend more on your collections, product pages, reviews and links than on the platform.' },
        { q: 'Do I need an SEO app for Shopify?', a: 'Not to start. Titles, descriptions, alt text, URLs and redirects can all be edited in Shopify. An app can save time on large catalogs, but remove it if you stop using it.' },
        { q: 'How long does Shopify SEO take?', a: 'Often weeks for small fixes on pages that already rank, and several months for a new store. It depends on competition and on how much useful content and trust you already have.' },
        { q: 'Should I edit robots.txt on Shopify?', a: 'Usually no. Shopify says the default works for most stores, and its support team cannot help with custom versions.' },
        { q: 'Why are my Shopify products not on Google?', a: 'Common reasons are a store password, a new domain, a product that is not available in the online store channel, or pages with copied text. Use the URL Inspection tool in Search Console to see the reason for one page.' },
        { q: 'Are collections or products more important for SEO?', a: 'Collections usually matter more for general searches such as "linen shirts". Product pages matter for searches with a brand, a model or an exact feature.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Shopify Help Center: SEO overview', url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview' },
        { title: 'Shopify Help Center: Adding keywords for SEO', url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/adding-keywords' },
        { title: 'Shopify Help Center: Editing robots.txt', url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt' },
        { title: 'Google Search Central: Merchant listing structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing' },
        { title: 'Google Search Central: Creating helpful content', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
        { title: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
      ] },
      { type: 'cta', text: 'Tell Loraloop what you sell. It finds the searches you can win and writes the guides, and you approve each one first.' },
    ],
    relatedSlugs: ['ecommerce-seo-guide', 'agentic-commerce-guide-online-stores', 'get-new-customers-shopify-without-discounts', 'schema-markup-for-ai-search-guide'],
    relatedTools: ['aeo-checker', 'schema-markup-generator', 'robots-txt-tester'],
  },

  // "ecommerce seo", "product page seo", "category page seo"
  {
    id: 404,
    slug: 'ecommerce-seo-guide',
    title: 'Ecommerce SEO: How to Get Category and Product Pages Found',
    seoTitle: 'Ecommerce SEO Guide: Category Pages, Product Pages and AI',
    description: 'A practical ecommerce SEO guide for any platform: category pages, product pages, filters, variants, out-of-stock items, structured data and AI answers.',
    category: 'Business',
    content: [
      { type: 'paragraph', text: 'SEO for a store is different from SEO for a blog. You have hundreds of similar pages, products that come and go, filters that create thousands of URLs, and big marketplaces in the same results. This guide covers the parts that are special to stores, on any platform.' },
      { type: 'callout', text: 'Quick answer: Ecommerce SEO means making category and product pages easy to find, read and trust. Link every product from a category, give each category one main search, write original product details, keep filter pages under control, add Product structured data, and handle out-of-stock items with care. Category pages usually deserve your attention first, because they match broader searches.' },

      { type: 'heading', text: 'Start With Site Structure' },
      { type: 'paragraph', text: 'Google finds your products by following links. Its advice for stores is simple: link from menus to categories, from categories to sub-categories, and from sub-categories to every product.' },
      { type: 'list', items: [
        'Use normal links in your menus. Google advises against navigation that works only through JavaScript events.',
        'Link your best sellers from the home page or from guides. It shows they matter.',
        'If some products cannot be linked, list them in a sitemap or a Google Merchant Center feed.',
        'Use readable addresses such as /product/black-t-shirt instead of /product/3243.',
        'Do not put session IDs or tracking codes in links inside your own site.',
      ] },
      { type: 'paragraph', text: 'A quick test: pick a random product and try to reach it from the home page using only the menu. If you cannot, a search engine has the same problem.' },

      { type: 'heading', text: 'Match Each Search to One Page' },
      { type: 'table', headers: ['Search', 'The person wants', 'Page to build'], rows: [
        ['running shoes', 'To see a range', 'Main category'],
        ['running shoes for flat feet', 'A shorter list', 'Sub-category or guide'],
        ['brand model 12 review', 'Proof', 'Product page with real reviews'],
        ['brand model 12 size 10', 'To buy', 'Product page'],
        ['how often to replace running shoes', 'An answer', 'Guide that links to the category'],
      ] },
      { type: 'paragraph', text: 'Search for each phrase yourself before you build the page. If the first results are all category pages, a blog post will struggle there, and the other way around.' },

      { type: 'heading', text: 'Category Page SEO' },
      { type: 'paragraph', text: 'A category page has one job: help a person choose. Build it in this order.' },
      { type: 'numbered-list', items: [
        'A clear heading with the words people use, such as "Trail Running Shoes".',
        'Two or three sentences on what is here and how the range differs.',
        'Products, with price, rating and stock visible without a click.',
        'Links to narrower categories, such as "wide fit" or "waterproof".',
        'A short "how to choose" section below the products.',
        'Three to five real questions with direct answers.',
      ] },
      { type: 'subheading', text: 'Example of a useful introduction' },
      { type: 'callout', text: '"Trail running shoes with deeper grip and a tougher upper than road shoes. For muddy ground, choose lugs of 5 mm or more. For mixed road and trail, choose a lower profile. Free returns for 60 days." (Example text. Use your own facts.)' },

      { type: 'heading', text: 'Product Page SEO' },
      { type: 'table', headers: ['Part of the page', 'What to include', 'Common mistake'], rows: [
        ['Title', 'Brand, product, key feature', 'Only an internal model code'],
        ['First lines', 'What it is, who it is for, main benefit', 'A slogan'],
        ['Details', 'Size, weight, material, compatibility', 'Specs only inside an image'],
        ['Photos', 'Your own, with alt text', 'The same supplier photos as everyone'],
        ['Delivery and returns', 'Cost, time, return window', 'Hidden until checkout'],
        ['Reviews', 'Real, with dates and photos', 'Only five-star reviews'],
        ['Questions', 'What support hears every week', 'Invented questions'],
      ] },
      { type: 'paragraph', text: 'With a large catalog, do not try to rewrite everything. Sort by profit, take the top 20 products, and write those by hand. Then use what you learned to build a template for the rest.' },
      { type: 'tool', slug: 'aeo-checker', link: 'free AEO checker', text: 'You can test any category or product page with our free AEO checker. It reads the page and lists what to fix first.' },

      { type: 'heading', text: 'Filters, Variants and Duplicate Pages' },
      { type: 'subheading', text: 'Filters' },
      { type: 'paragraph', text: 'Color, size and price filters can turn one category into thousands of addresses. Most of them should not be in Google. Decide with one question: do people search for this combination?' },
      { type: 'table', headers: ['Filter result', 'What to do'], rows: [
        ['People search for it ("black running shoes")', 'Make a real sub-category with its own text and link'],
        ['Useful for shoppers, not searched ("size 9.5, under $80")', 'Keep it for users, point the canonical to the main category'],
        ['No products match', 'Use noindex or return a 404'],
      ] },
      { type: 'subheading', text: 'Variants' },
      { type: 'paragraph', text: 'Google suggests that each variant can be reached by its own address, for example with ?color=navy. If the option in the address is not required, use the address without it as the canonical. In structured data, ProductGroup connects the variants, and each variant needs its own ID, such as a SKU or GTIN.' },
      { type: 'subheading', text: 'Copied descriptions' },
      { type: 'paragraph', text: 'If fifty stores use the same supplier text, a search engine has little reason to pick yours. Add what only you know: your measurements, your photos, your support answers and your advice.' },

      { type: 'heading', text: 'Out-of-Stock and Discontinued Products' },
      { type: 'table', headers: ['Situation', 'Best action'], rows: [
        ['Back in a few weeks', 'Keep the page, mark it out of stock, offer a stock alert and show similar items'],
        ['Seasonal, back next year', 'Keep the page and say when it returns'],
        ['Gone, but there is a clear replacement', '301 redirect to the replacement'],
        ['Gone, with no replacement', 'Redirect to the closest category if it truly helps, or return a 404 or 410'],
      ] },
      { type: 'paragraph', text: 'Do not send every dead product to the home page. It confuses shoppers, and search engines may treat it as a missing page anyway.' },

      { type: 'heading', text: 'Structured Data for Stores' },
      { type: 'paragraph', text: 'Structured data tells search engines the facts of a page in a fixed format. For merchant listings, Google requires the product name, an image and an offer with price and currency. These extras are recommended:' },
      { type: 'list', items: [
        'Availability and item condition',
        'Shipping details and return policy',
        'Brand, GTIN or part number, and SKU',
        'Rating and reviews, only if they are visible on the page',
        'BreadcrumbList on category and product pages',
      ] },
      { type: 'tool', slug: 'schema-markup-generator', link: 'free schema markup generator', text: 'Our free schema markup generator makes Product markup you can paste into a page.' },
      { type: 'paragraph', text: 'The price in the markup, on the page and in your Merchant Center feed must be the same. A mismatch can get products disapproved.' },

      { type: 'heading', text: 'Ecommerce SEO for AI Answers' },
      { type: 'paragraph', text: 'When someone asks an AI app for "the best trail shoe for wide feet", it reads product pages, reviews and guides, then names a few options. Three things help you to be one of them.' },
      { type: 'numbered-list', items: [
        'Be readable. The important text must be in the page itself, not only loaded later by a script, and AI search bots must be allowed in.',
        'Be specific. "Wide fit, 4E, 290 g" can be quoted. "Amazing comfort" cannot.',
        'Be confirmed elsewhere. Independent reviews and guides make your own claims easier to believe.',
      ] },
      { type: 'paragraph', text: 'Google says structured data is not required for its AI features and that no special AI files are needed. A Merchant Center feed, on the other hand, can help products appear in AI answers.' },
      screen('aeo', 1350, 'Loraloop AI answers page that shows, for each buyer question, which AI apps name the sample brand and which competitors are named instead', 'Checking buyer questions in Loraloop, shown with a sample brand. "Named instead" is your list of pages to study.'),

      { type: 'heading', text: 'What to Fix First' },
      { type: 'table', headers: ['Fix', 'Effort', 'Why it comes early'], rows: [
        ['Pages blocked or not indexed', 'Low', 'Nothing else works until this does'],
        ['Titles on the top 10 categories', 'Low', 'Fast change on pages that matter most'],
        ['Delivery and return facts on product pages', 'Low', 'Helps search, AI answers and sales'],
        ['Category text and questions', 'Medium', 'Broader searches with many buyers'],
        ['Rewriting the top 20 products', 'Medium', 'Protects your best revenue'],
        ['Buying guides', 'High', 'Builds trust and links over time'],
      ] },

      { type: 'heading', text: 'Measure Sales, Not Only Rankings' },
      { type: 'list', items: [
        'Organic sales by landing page type: category, product, guide',
        'Clicks without your brand name, in Google Search Console',
        'Share of products that are indexed',
        'How often AI apps name you for a fixed list of questions',
      ] },

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'With Google Search Console connected, Sophie can show which pages lost the most visitors and what to change on each one. Loraloop also writes buying guides around real searches and checks every week whether AI apps name you. Nothing is published until you approve it. This is part of Pro and Scale.' },

      { type: 'faq', items: [
        { q: 'What is ecommerce SEO?', a: 'It is the work of making an online store\'s category pages, product pages and guides easy to find in search engines and AI answers, so more people arrive without paid ads.' },
        { q: 'Are category pages or product pages better for SEO?', a: 'Category pages usually fit broad searches such as "trail running shoes". Product pages fit exact searches with a brand, model or size. A store needs both, but categories often come first.' },
        { q: 'How much text does a category page need?', a: 'There is no required number. Two or three useful sentences at the top and a short guide with real questions below the products are enough for most stores.' },
        { q: 'Should I delete out-of-stock product pages?', a: 'Not if the product is coming back. Keep the page, mark it out of stock and suggest similar items. Redirect it only when the product is gone and there is a close replacement.' },
        { q: 'Do product descriptions have to be unique?', a: 'You will not get a penalty just for using supplier text, but the page gives search engines little reason to choose it. Rewrite your most important products first.' },
        { q: 'How is ecommerce SEO different from AEO?', a: 'SEO helps your pages rank in search results. AEO helps your brand get named in AI answers. Clear facts, readable pages and trusted reviews help with both.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Google Search Central: Help Google understand your ecommerce site structure', url: 'https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure' },
        { title: 'Google Search Central: Designing a URL structure for ecommerce sites', url: 'https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites' },
        { title: 'Google Search Central: Product variant structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/product-variants' },
        { title: 'Google Search Central: Merchant listing structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing' },
        { title: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
      ] },
      { type: 'cta', text: 'Loraloop finds what your buyers search and ask, then writes the pages that answer them. You approve each one first.' },
    ],
    relatedSlugs: ['shopify-seo-checklist', 'agentic-commerce-guide-online-stores', 'ai-keyword-research-2026', 'geo-for-ecommerce-ai-shopping-assistants'],
    relatedTools: ['aeo-checker', 'schema-markup-generator', 'robots-txt-tester'],
  },

  // "abandoned cart email"
  {
    id: 405,
    slug: 'abandoned-cart-email-examples',
    title: 'Abandoned Cart Emails: Timing, Examples and Templates That Work',
    seoTitle: 'Abandoned Cart Email: Examples, Timing and Templates',
    description: 'Abandoned cart email examples you can copy: a three-email sequence with timing, templates, subject lines, 2026 benchmarks, discounts and legal basics.',
    category: 'Business',
    content: [
      { type: 'paragraph', text: 'Someone chose a product, started to pay and left. That person is closer to buying than almost anyone else you can reach. A short, helpful email often brings them back. Here is a full sequence you can copy, with the reasons behind it.' },
      { type: 'callout', text: 'Quick answer: An abandoned cart email reminds a shopper about items they left behind. A good starting sequence has three emails: a simple reminder after about 1 hour, an email that answers doubts after about 24 hours, and a last note after about 72 hours. Show the product, link straight back to the cart, state shipping and returns, and stop as soon as the person buys.' },

      { type: 'heading', text: 'Why People Leave Their Cart' },
      { type: 'paragraph', text: 'Baymard Institute puts the average cart abandonment rate at 70.22%, based on 50 studies published between 2006 and 2025. Many of those people were never going to buy that day: 42% of US online shoppers say they left a cart because they were just browsing. Baymard asked the others for their reasons.' },
      { type: 'bars', title: 'Why shoppers leave during checkout', bars: [
        { label: 'Extra costs too high (shipping, tax, fees)', value: 40, display: '40%', highlight: true },
        { label: 'Delivery was too slow', value: 20, display: '20%' },
        { label: 'Did not trust the site with card details', value: 19, display: '19%' },
        { label: 'The site wanted me to create an account', value: 18, display: '18%' },
        { label: 'Checkout too long or complicated', value: 17, display: '17%' },
        { label: 'Website had errors or crashed', value: 17, display: '17%' },
        { label: 'Returns policy was not good enough', value: 13, display: '13%' },
      ], note: 'Source: Baymard Institute, updated October 28, 2026. People who were just browsing are left out. Shoppers could give more than one reason.' },
      { type: 'paragraph', text: 'Look at the list again. Most reasons are about cost, time and trust, not about forgetting. So a reminder alone is not enough. Your emails should answer these doubts.' },

      { type: 'heading', text: 'The Three-Email Sequence' },
      { type: 'table', headers: ['Email', 'Send after', 'Job', 'Discount?'], rows: [
        ['1. Reminder', 'About 1 hour', 'Make it easy to finish', 'No'],
        ['2. Answer doubts', 'About 24 hours', 'Shipping, returns, reviews, help', 'No'],
        ['3. Last note', 'About 72 hours', 'A final reason, or a goodbye', 'Only if your margin allows it'],
      ] },
      { type: 'paragraph', text: 'These times are a starting point, not a rule. For a $20 product, everything can happen in a day. For a $900 sofa, people compare for weeks, so leave more time and send advice instead of pressure.' },

      { type: 'heading', text: 'Email 1: The Reminder' },
      { type: 'paragraph', text: 'Keep it short. One product picture, one button. Write it like a helpful shop assistant.' },
      { type: 'callout', text: 'Subject: You left something behind. Preview: Your cart is saved. Body: Hi [first name], you were looking at the [product]. We saved your cart, so you can pick up where you stopped. [Button: Back to my cart] Did something go wrong at checkout? Reply to this email and a real person will help. [Store name]' },
      { type: 'paragraph', text: 'The last lines matter. Replies tell you about broken payment methods and confusing shipping costs that no report shows.' },

      { type: 'heading', text: 'Email 2: Answer the Doubts' },
      { type: 'callout', text: 'Subject: Questions about the [product]? Preview: Delivery, returns and what customers say. Body: Hi [first name], here is what people usually ask before they order. Delivery: [X] days, [cost]. Returns: [X] days, [who pays]. Sizing: [one helpful line]. "[Real customer quote]" [Customer name] [Button: Finish my order]' },
      { type: 'paragraph', text: 'Use a real quote from a real review. If you have none yet, leave that part out.' },

      { type: 'heading', text: 'Email 3: The Last Note' },
      { type: 'callout', text: 'Subject: Should we keep your cart? Preview: This is our last reminder. Body: Hi [first name], we will clear your cart soon. If the [product] is not right, these are close: [two alternatives]. If it is, your cart is one click away. [Button: See my cart] Either way, thank you for looking.' },
      { type: 'paragraph', text: 'Say "last reminder" only if it is true. The same goes for "only 2 left". False urgency costs you trust, and misleading claims can break consumer law.' },

      { type: 'heading', text: 'Subject Lines You Can Test' },
      { type: 'table', headers: ['Type', 'Example'], rows: [
        ['Simple', 'You left something behind'],
        ['Product name', 'Your [product] is still here'],
        ['Help', 'Did something go wrong at checkout?'],
        ['Delivery', 'Order today, delivered by [day]'],
        ['Reassurance', 'Free returns on your [product]'],
        ['Goodbye', 'Should we keep your cart?'],
      ] },
      { type: 'paragraph', text: 'Test one thing at a time and judge it by orders, not opens. Some email apps load pictures automatically, which makes open rates look higher than they are.' },

      { type: 'heading', text: 'Should You Offer a Discount?' },
      { type: 'paragraph', text: 'Not in the first email. Regular customers quickly learn to leave a cart and wait for a coupon. Use this order instead:' },
      { type: 'numbered-list', items: [
        'Fix the real reason first. Show shipping cost earlier and allow guest checkout.',
        'Offer help: size advice, a payment option, a faster answer.',
        'Offer something that costs you less than a discount, such as free shipping over a certain amount.',
        'If you still want a discount, limit it to first-time buyers, in the last email, with a real end date.',
      ] },
      { type: 'paragraph', text: 'Example: on an $80 order with $41 left after product, shipping and fees, a 10% coupon costs $8. That is about a fifth of your profit on a sale you might have won with a reminder.' },

      { type: 'heading', text: 'Benchmarks: What Is a Good Result?' },
      { type: 'stats', stats: [
        { value: '6%', label: 'Average click rate for abandoned cart emails' },
        { value: '11.3%', label: 'Click rate for the top 10% of brands' },
        { value: '$6.77', label: 'Average revenue per person who gets the email' },
        { value: '$13.70', label: 'Revenue per person for the top 10%' },
      ] },
      { type: 'paragraph', text: 'These numbers come from Klaviyo\'s 2026 report on more than 110,000 of its customers. They cover all kinds of stores, so compare yourself with last month first. A shop with $15 products will not reach the revenue per person of a shop with $300 products.' },

      { type: 'heading', text: 'How to Set It Up' },
      { type: 'numbered-list', items: [
        'Pick the trigger: "started checkout" or "added to cart". Checkout is the stronger sign, and you are more likely to have the email address.',
        'Add the waits: 1 hour, 24 hours, 72 hours.',
        'Add an exit rule: stop when the person places an order.',
        'Leave out people who got a cart email in the last week or two.',
        'Fill in the product name, photo, price and cart link automatically.',
        'Send a test to yourself and open it on a phone. Tap the button and check that the cart is really there.',
        'Turn it on and check the first ten sends by hand.',
      ] },
      screen('workflows', 1350, 'Loraloop Workflows page with three email flows: a welcome series, a cart reminder for people who started checkout without ordering, and a win-back draft', 'Email flows in Loraloop, shown with a sample brand. The cart reminder starts when someone starts checkout and does not order.'),
      { type: 'tool', slug: 'utm-builder', link: 'free UTM link builder', text: 'Tag the links in each email so you can see which one brings orders. Our free UTM link builder keeps the names tidy.' },

      { type: 'heading', text: 'The Legal Basics' },
      { type: 'paragraph', text: 'Cart emails are usually treated as marketing. In the US, the CAN-SPAM Act applies. The FTC guide asks you to:' },
      { type: 'list', items: [
        'Use honest sender details and subject lines',
        'Include a valid postal address',
        'Give a clear way to opt out that works for at least 30 days after you send',
        'Honor an opt-out within 10 business days',
      ] },
      { type: 'paragraph', text: 'Each email that breaks the rules can cost up to $53,088, according to the FTC guide. The UK, the EU and Canada are stricter and often need consent before you send marketing emails. Check the rules for the countries you sell to. This is general information, not legal advice.' },

      { type: 'heading', text: 'Common Mistakes' },
      { type: 'list', items: [
        'Sending a reminder to someone who already bought',
        'A button that opens the home page instead of the cart',
        'Five products and four buttons in one email',
        'A discount in the first email, every time',
        'A no-reply address, so you never hear what went wrong',
        'Fixing emails while the checkout still hides the shipping cost',
      ] },

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'Ask Elliot, the email teammate, for a cart reminder and describe your store in one sentence. Loraloop writes the emails in your brand voice and builds the flow with waits and conditions. It works with Klaviyo, Mailchimp or Loraloop\'s own newsletter. You send yourself a test, and nothing goes out until you turn it on. Email flows are part of Pro and Scale.' },

      { type: 'faq', items: [
        { q: 'What is an abandoned cart email?', a: 'It is an automatic email to a shopper who added items to a cart or started checkout but did not buy. It shows the items again and links back to the cart.' },
        { q: 'When should I send the first abandoned cart email?', a: 'About one hour after the person leaves is a good starting point. It gives them time to finish alone while the product is still fresh in their mind. Test a longer wait for expensive products.' },
        { q: 'How many abandoned cart emails should I send?', a: 'Start with three: a reminder, an email that answers doubts and a last note. Stop the sequence as soon as the person orders.' },
        { q: 'What is a good click rate for abandoned cart emails?', a: 'Klaviyo\'s 2026 report gives an average of 6%, and 11.3% for the top 10% of brands.' },
        { q: 'Should an abandoned cart email include a discount?', a: 'Not in the first email. Answer questions about shipping, returns and trust first. If you use a discount, keep it for the last email and for first-time buyers.' },
        { q: 'Are abandoned cart emails legal?', a: 'In the US, yes, if you follow CAN-SPAM rules such as an easy opt-out and honest subject lines. The UK, the EU and Canada often need consent first, so check local rules.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Baymard Institute: Cart abandonment rate statistics', url: 'https://baymard.com/lists/cart-abandonment-rate' },
        { title: 'Klaviyo: 2026 abandoned cart benchmark report', url: 'https://www.klaviyo.com/blog/abandoned-cart-benchmarks' },
        { title: 'FTC: CAN-SPAM Act compliance guide for business', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
      ] },
      { type: 'cta', text: 'Describe your store once. Loraloop writes your cart reminder and builds the flow, and nothing is sent until you turn it on.' },
    ],
    relatedSlugs: ['email-marketing-strategy', 'after-black-friday-retention-plan-shopify', 'ai-email-marketing-for-small-businesses-campaigns-newsletters-and-flows', 'utm-parameters-guide'],
    relatedTools: ['utm-builder', 'break-even-roas-calculator'],
  },

  // "what is a good roas"
  {
    id: 406,
    slug: 'what-is-a-good-roas',
    title: 'What Is a Good ROAS? Find Your Real Number in 5 Minutes',
    seoTitle: 'What Is a Good ROAS? Formula, Benchmarks and Break-Even',
    description: 'A good ROAS depends on your margin. Get the ROAS formula, break-even and target ROAS tables, 2026 benchmarks by industry and fixes for a low ROAS.',
    category: 'Advertising',
    content: [
      { type: 'paragraph', text: 'Search for a good ROAS and you will read "4 to 1" everywhere. For one store, that is a big profit. For another, it is a slow way to go broke. The difference is margin. This guide shows how to find your own number and what to do when you are below it.' },
      { type: 'callout', text: 'Quick answer: A good ROAS is any number above your break-even ROAS. Break-even ROAS is 1 divided by your profit margin before ads. With a 50% margin you break even at 2.0. With a 25% margin you need 4.0. Industry averages are useful for context only: they do not know your costs.' },

      { type: 'heading', text: 'What ROAS Means' },
      { type: 'paragraph', text: 'ROAS stands for return on ad spend. It is the revenue from ads divided by the cost of those ads. If you spend $1,000 and the ads bring in $3,400, your ROAS is 3.4. You may also see it written as 3.4x, 340% or 3.4 to 1.' },
      { type: 'paragraph', text: 'Google Ads writes it as a percentage. In Google\'s own example, a store that wants $5 in sales for each $1 of ads sets a target ROAS of 500%.' },
      { type: 'paragraph', text: 'ROAS counts revenue, not profit. That is its weakness, and it is why break-even matters.' },

      { type: 'heading', text: 'Step 1: Find Your Break-Even ROAS' },
      { type: 'paragraph', text: 'Work out what is left from an average order before you pay for ads. Here is an example with an $80 order.' },
      { type: 'table', headers: ['Line', 'Example'], rows: [
        ['Order value, without sales tax', '$80'],
        ['Product cost', '-$28'],
        ['Shipping and packing', '-$8'],
        ['Payment fees', '-$3'],
        ['Left before ads', '$41'],
        ['Margin before ads', '$41 / $80 = 51%'],
        ['Break-even ROAS', '1 / 0.51 = 1.95'],
      ] },
      { type: 'paragraph', text: 'At a ROAS of 1.95 this store neither earns nor loses on the first order. Above it, ads make money. Remember discounts and returns. If you often sell with 15% off, use the discounted price.' },
      { type: 'tool', slug: 'break-even-roas-calculator', link: 'break-even ROAS calculator', text: 'To skip the math, enter your numbers in our free break-even ROAS calculator.' },

      { type: 'heading', text: 'Step 2: Set a Target That Leaves Profit' },
      { type: 'paragraph', text: 'Break-even is the floor. To find a target, take the profit you want off your margin first: 1 divided by (margin minus desired profit).' },
      { type: 'table', headers: ['Margin before ads', 'Break-even ROAS', 'ROAS for 10% profit'], rows: [
        ['20%', '5.0', '10.0'],
        ['30%', '3.3', '5.0'],
        ['40%', '2.5', '3.3'],
        ['50%', '2.0', '2.5'],
        ['60%', '1.7', '2.0'],
        ['70%', '1.4', '1.7'],
      ] },
      { type: 'paragraph', text: 'The 10% still has to cover rent, wages and tools. Look at the first row: with a 20% margin, ads on the first order are very hard to make profitable. A higher price, bundles or repeat orders will help more than a new campaign.' },

      { type: 'heading', text: 'ROAS Benchmarks by Industry' },
      { type: 'paragraph', text: 'These are the averages Shopify published in August 2026, based on data from Ryze AI. The page gives no date range for them, and other reports show different numbers.' },
      { type: 'table', headers: ['Industry', 'Google Ads', 'Meta Ads'], rows: [
        ['Beauty and skin care', '6.1', '3.2'],
        ['Apparel and fashion', '4.8', '2.9'],
        ['Home and garden', '4.2', '2.8'],
        ['Food and beverage', '3.2', '2.1'],
      ] },
      { type: 'paragraph', text: 'Why is Google higher? Many of its clicks come from people who are already searching, some of them for your brand name. Meta often reaches people who had never heard of you. The two numbers measure different jobs, so do not move your whole budget to Google because of this table.' },
      { type: 'paragraph', text: 'Shopify also advises comparing yourself with the median rather than the average, because a few very strong accounts pull the average up.' },

      { type: 'heading', text: 'When a Low ROAS Is Fine' },
      { type: 'list', items: [
        'Customers come back. If people reorder coffee every month, you can break even or even lose a little on order one. Check that they really do come back before you count on it.',
        'You are reaching new people. Campaigns for new customers almost always show a lower ROAS than ads to people who know you.',
        'You are testing. A new ad needs some spend before it can be judged.',
        'You are launching. Set an amount you can afford to lose, and an end date.',
      ] },

      { type: 'heading', text: 'When a High ROAS Is a Warning' },
      { type: 'list', items: [
        'Most sales come from searches for your own brand name. Many of those people would have bought anyway.',
        'The budget is so small that only the easiest buyers see your ads.',
        'Ads run mainly to past customers and recent visitors.',
        'Revenue is counted twice, for example by two pixels.',
      ] },
      { type: 'paragraph', text: 'Example: Store A spends $1,000 at a ROAS of 6 and earns $6,000. Store B spends $10,000 at a ROAS of 3 and earns $30,000. With a 50% margin, A keeps $2,000 after ads and B keeps $5,000. The lower ROAS wins.' },

      { type: 'heading', text: 'Why Ad Platforms and Your Shop Disagree' },
      { type: 'paragraph', text: 'Add up the sales that Meta and Google claim and the total is often higher than your real revenue. Both can claim the same order, because each one sees only its own ads. So keep a second number that nobody can argue with:' },
      { type: 'callout', text: 'MER (marketing efficiency ratio) = total store revenue / total ad spend. If you had $60,000 in sales and spent $15,000 on all ads, your MER is 4.0.' },
      { type: 'table', headers: ['Number', 'Use it for', 'Do not use it for'], rows: [
        ['Platform ROAS', 'Comparing ads and campaigns inside one platform', 'Judging the whole business'],
        ['MER', 'Weekly check of total ad spend', 'Choosing between two ads'],
        ['New customer cost', 'Checking growth', 'Brands that sell only once to everyone'],
      ] },
      screen('results', 1350, 'Loraloop dashboard for a sample store with sales, ad spend, return on ad spend of 3.40 and cost per result, compared with the usual level', 'Sales, ad spend and return on ad spend side by side in Loraloop, shown with sample numbers.'),

      { type: 'heading', text: 'How to Improve a Low ROAS' },
      { type: 'paragraph', text: 'ROAS has only a few parts: the cost of a click, the share of visitors who buy, and the order value. Find the weak one before you change anything.' },
      { type: 'table', headers: ['What you see', 'Likely problem', 'First fix'], rows: [
        ['Few clicks, high cost per click', 'The ad', 'Test new first lines and pictures'],
        ['ROAS falls while people see the same ad often', 'A tired ad', 'Replace the ad and keep the audience'],
        ['Many clicks, few carts', 'Page does not match the ad', 'Same product, same offer, same words on the page'],
        ['Many carts, few orders', 'Checkout or shipping cost', 'Show costs early, add a cart reminder'],
        ['Good sales, low ROAS', 'Order value too low', 'Bundles, or free shipping over a set amount'],
        ['Google spend on odd searches', 'Poor search terms', 'Add negative keywords'],
      ] },
      { type: 'numbered-list', items: [
        'Check tracking first. Compare last week\'s orders in your shop with the orders the platform reports.',
        'Pause clear waste: search terms and ads that spent a lot and sold nothing.',
        'Fix the weak part from the table above.',
        'Change one thing, then wait for enough orders before you decide.',
      ] },

      { type: 'heading', text: 'Setting a Target ROAS in Google Ads' },
      { type: 'paragraph', text: 'Google\'s target ROAS bidding tries to keep your conversion value per cost at the number you set. For Search and Shopping campaigns, Google asks for at least 15 conversions in the past 30 days. Take your recent conversion value per cost, multiply it by 100, and start near that number. A target far above your history can cut your traffic sharply. Move it in small steps.' },

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'Sam, the ads teammate, checks your ad accounts every day. Sam finds search terms that never sell, tired ads and budgets that run out too early, then ranks the fixes. New campaigns and higher spend always wait for your yes. You pay Google and Meta directly for ads. Ads are part of Pro and Scale.' },

      { type: 'faq', items: [
        { q: 'What is a good ROAS for ecommerce?', a: 'One that is above your break-even point. Divide 1 by your margin before ads. A store with a 50% margin breaks even at 2.0, so 2.5 or more leaves profit. A store with a 25% margin needs more than 4.0.' },
        { q: 'Is a ROAS of 2 good?', a: 'It is good if your margin before ads is above 50%. At a 40% margin you need 2.5 to break even, so a ROAS of 2 loses money on the first order.' },
        { q: 'Is a 4 to 1 ROAS good?', a: 'It is profitable on the order itself if your margin before ads is above 25%. Below that, you lose money at 4 to 1.' },
        { q: 'What is the formula for ROAS?', a: 'ROAS = revenue from ads / cost of ads. Spend $500, earn $1,500, and your ROAS is 3.' },
        { q: 'What is the difference between ROAS and ROI?', a: 'ROAS compares revenue with ad spend only. ROI compares profit with all the costs of the investment. A campaign can have a high ROAS and a negative ROI.' },
        { q: 'Why is my Meta ROAS lower than my Google ROAS?', a: 'Google often reaches people who are already searching for a product or for your brand. Meta often reaches people who do not know you yet, so fewer buy at once.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Shopify: ROAS benchmarks by industry', url: 'https://www.shopify.com/blog/roas-benchmarks-by-industry' },
        { title: 'Google Ads Help: About target ROAS bidding', url: 'https://support.google.com/google-ads/answer/6268637' },
      ] },
      { type: 'cta', text: 'Let Sam find what pulls your ROAS down. You get a ranked list of fixes, and nothing changes until you approve it.' },
    ],
    relatedSlugs: ['how-to-scale-meta-ads-without-killing-roas', 'smart-bidding-target-cpa-vs-target-roas', 'meta-ads-cpm-rising-how-to-lower-cost-per-result', 'google-ads-search-terms-negative-keywords'],
    relatedTools: ['break-even-roas-calculator', 'google-ads-budget-calculator', 'creative-testing-calculator'],
  },

  // "utm parameters"
  {
    id: 407,
    slug: 'utm-parameters-guide',
    title: 'UTM Parameters Explained: Names, Examples and a Simple System',
    seoTitle: 'UTM Parameters: What They Are, Examples and Naming Rules',
    description: 'What each UTM parameter means, copy-ready examples for email, social and ads, the names GA4 understands, and how to fix Unassigned or Direct traffic.',
    category: 'Business',
    content: [
      { type: 'paragraph', text: 'You post a link in a newsletter, on Instagram and with a creator. Sales go up. Which one did it? Without UTM parameters you guess. With them, your analytics tells you. The tags are easy. Using the same names every time is the hard part, so this guide gives you a system.' },
      { type: 'callout', text: 'Quick answer: UTM parameters are short tags at the end of a link that tell your analytics where a visitor came from. Always use three: utm_source (which site or app), utm_medium (what kind of channel) and utm_campaign (which promotion). Write them in lowercase, use the same names every time, and never put them on links inside your own website.' },

      { type: 'heading', text: 'What a UTM Link Looks Like' },
      { type: 'callout', text: 'https://yourstore.com/linen-shirts?utm_source=newsletter&utm_medium=email&utm_campaign=spring_launch' },
      { type: 'paragraph', text: 'Everything after the question mark is for your analytics. The page itself looks the same to the visitor. The question mark starts the list, and an & separates each tag. If your link already has a question mark, start your tags with & instead.' },
      { type: 'tool', slug: 'utm-builder', link: 'free UTM link builder', text: 'You do not need to type this by hand. Our free UTM link builder puts it together and keeps the names tidy.' },

      { type: 'heading', text: 'The UTM Parameters and What They Mean' },
      { type: 'table', headers: ['Parameter', 'Question it answers', 'Example', 'Use it'], rows: [
        ['utm_source', 'Which site, app or list?', 'instagram, newsletter', 'Always'],
        ['utm_medium', 'What kind of channel?', 'email, social, cpc', 'Always'],
        ['utm_campaign', 'Which promotion?', 'spring_launch', 'Always'],
        ['utm_content', 'Which link or ad?', 'button_top, video_a', 'When you have more than one link'],
        ['utm_term', 'Which paid keyword?', 'linen_shirt', 'Search ads you tag by hand'],
        ['utm_id', 'Which campaign ID?', 'spring27', 'When you import cost data'],
        ['utm_source_platform', 'Which buying platform?', 'your ad tool', 'Larger teams'],
      ] },
      { type: 'paragraph', text: 'Google Analytics also accepts utm_creative_format and utm_marketing_tactic, but Google says it does not show them in reports at the moment. You can skip both.' },

      { type: 'heading', text: 'Source or Medium? The Easy Way to Remember' },
      { type: 'paragraph', text: 'The source is a name. The medium is a type. "Instagram" is a name, "social" is a type. "Klaviyo newsletter" is a name, "email" is a type. If you could buy a T-shirt with its logo on it, it is probably a source.' },

      { type: 'heading', text: 'The Medium Names GA4 Understands' },
      { type: 'paragraph', text: 'This is where most setups break. Google Analytics 4 sorts visits into channels by fixed rules, and you cannot edit the default ones. If your medium does not fit a rule, the visit can land in "Unassigned".' },
      { type: 'table', headers: ['Channel in GA4', 'What the rule looks for', 'Safe choice'], rows: [
        ['Email', 'Source or medium is email, e-mail, e_mail or "e mail"', 'utm_medium=email'],
        ['Organic Social', 'A known social site, or medium is social, social-network, social-media or sm', 'utm_medium=social'],
        ['Paid Social', 'A known social site plus a paid medium', 'utm_medium=paid_social'],
        ['Paid Search', 'A known search site plus a paid medium', 'utm_medium=cpc'],
        ['Affiliates', 'Medium is affiliate', 'utm_medium=affiliate'],
        ['SMS', 'Source or medium is sms', 'utm_medium=sms'],
      ] },
      { type: 'paragraph', text: 'A paid medium means one that contains "cp" (such as cpc or cpm), equals ppc or retargeting, or starts with "paid". So "paid_social" works and "social_ads" does not count as paid.' },

      { type: 'heading', text: 'Copy-Ready Examples' },
      { type: 'table', headers: ['Where the link goes', 'source', 'medium', 'campaign', 'content'], rows: [
        ['Newsletter button', 'newsletter', 'email', 'spring_launch', 'button_top'],
        ['Cart reminder email', 'klaviyo', 'email', 'cart_reminder', 'email_2'],
        ['Instagram bio', 'instagram', 'social', 'bio_link', ''],
        ['LinkedIn post', 'linkedin', 'social', 'spring_launch', 'founder_post'],
        ['Facebook ad', 'facebook', 'paid_social', 'spring_launch', 'video_a'],
        ['Microsoft ad', 'bing', 'cpc', 'linen_shirts', 'headline_1'],
        ['Creator video', 'youtube', 'affiliate', 'spring_launch', 'creator_name'],
        ['Text message', 'sms', 'sms', 'spring_launch', ''],
        ['QR code on a box', 'packaging', 'qr', 'reorder', 'insert_card'],
      ] },
      { type: 'paragraph', text: 'The QR example will show as Unassigned in the default channels, because no rule covers it. That is fine if you look at it by source and medium. You can also make your own channel group in GA4.' },

      { type: 'heading', text: 'Five Naming Rules' },
      { type: 'numbered-list', items: [
        'Use lowercase only. Google treats utm_source=google and utm_source=Google as two different values.',
        'Use one separator. Choose _ or -, then never mix them. Do not use spaces.',
        'Keep one list of allowed sources and mediums. Nobody invents a new one without adding it to the list.',
        'Name the campaign once and use that name in every channel, so you can compare them.',
        'Never add personal data such as an email address or a name. Links are shared, saved and logged.',
      ] },
      { type: 'subheading', text: 'A tracking sheet you can copy' },
      { type: 'table', headers: ['Date', 'Campaign', 'Source', 'Medium', 'Content', 'Final link', 'Owner'], rows: [
        ['Mar 3', 'spring_launch', 'newsletter', 'email', 'button_top', '(paste)', 'Ana'],
        ['Mar 3', 'spring_launch', 'instagram', 'social', 'story_1', '(paste)', 'Ben'],
      ] },

      { type: 'heading', text: 'Where Not to Use UTM Tags' },
      { type: 'list', items: [
        'On links between pages of your own site. They can overwrite the real source, so a sale from an ad looks like a sale from your banner.',
        'On Google Ads links, if auto-tagging is on. Google adds its own click ID.',
        'On canonical tags and in your sitemap. Those need the clean address.',
        'On links you ask other sites to give you for SEO. The clean address is better.',
      ] },

      { type: 'heading', text: 'How to See the Results in GA4' },
      { type: 'numbered-list', items: [
        'Open your own tagged link once, then check the Realtime report.',
        'After a day or two, open Reports > Acquisition > Traffic acquisition.',
        'Change the main column to "Session source / medium" or "Session campaign".',
        'Look at key events and revenue, not only sessions.',
      ] },
      { type: 'paragraph', text: 'User acquisition shows what brought people the first time. Traffic acquisition shows what brought each visit. They answer different questions, so their numbers will not match.' },

      { type: 'heading', text: 'Fix Common Problems' },
      { type: 'table', headers: ['What you see', 'Likely reason', 'Fix'], rows: [
        ['Unassigned', 'The medium matches no GA4 rule', 'Use a medium from the table above'],
        ['Email shows as Direct', 'Links in the email have no tags', 'Turn on tagging in your email tool'],
        ['The same source twice', 'Capital letters', 'Lowercase everywhere from today'],
        ['Tags disappear', 'A redirect drops them', 'Test the link and fix the redirect'],
        ['(not set)', 'A tag is missing or empty', 'Fill in all three main tags'],
        ['Paid social counted as organic', 'Medium is "social"', 'Use paid_social for ads'],
      ] },
      { type: 'paragraph', text: 'GA4 does not rewrite old visits. A fix works from the day you make it.' },

      { type: 'heading', text: 'What About Visits From ChatGPT and Other AI Apps?' },
      { type: 'paragraph', text: 'You cannot tag a link that an AI app writes for you. But GA4 now has a default channel called AI Assistant for visits from apps such as ChatGPT, Gemini, Copilot, Deepseek and Grok. Check it once a month. Keep in mind that many people read an AI answer and later type your name into a search box, so the real effect is larger than this number.' },

      { type: 'heading', text: 'From Links to Decisions' },
      { type: 'paragraph', text: 'Tags are only useful if someone acts on them. Once a week, answer three questions: which source brought the most sales, which one cost the most for each sale, and what will we change?' },
      screen('results', 1350, 'Loraloop dashboard for a sample store showing sales, ad spend, visits and people reached for the last 30 days, with a button to ask Lora why a number changed', 'The Loraloop dashboard with sample numbers. "Ask Lora why" explains a change in plain words.'),

      { type: 'heading', text: 'How Loraloop Helps' },
      { type: 'paragraph', text: 'Connect your analytics, shop and ad accounts, and Nora writes a short report each week: what won, what lost and what to do next. Ask for it once and say when, for example "send me this every Monday at 8".' },

      { type: 'faq', items: [
        { q: 'What does UTM stand for?', a: 'Urchin Tracking Module. Urchin was a web analytics company that Google bought in 2005, and its product became Google Analytics.' },
        { q: 'Which UTM parameters are required?', a: 'Google says you should always use utm_source, utm_medium and utm_campaign when you add tags to a link. The others are optional.' },
        { q: 'Are UTM parameters case sensitive?', a: 'Yes. Google Analytics treats "Facebook" and "facebook" as two different values, so use lowercase everywhere.' },
        { q: 'Do UTM parameters hurt SEO?', a: 'Not when you use them on links in emails, posts and ads. Keep them off links inside your own site, and let your canonical tag point to the clean address.' },
        { q: 'Should I use UTM tags on internal links?', a: 'No. They can replace the real source of the visit in your reports. To track clicks on your own site, use events.' },
        { q: 'Why does my traffic show as Unassigned in GA4?', a: 'Usually because utm_medium does not match any channel rule. Use standard names such as email, social, paid_social, cpc, affiliate or sms.' },
      ] },
      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { title: 'Google Analytics Help: Collect campaign data with custom URLs', url: 'https://support.google.com/analytics/answer/10917952?hl=en' },
        { title: 'Google Analytics Help: Default channel group', url: 'https://support.google.com/analytics/answer/9756891?hl=en' },
      ] },
      { type: 'cta', text: 'Connect your channels and get a short report that says what worked, what did not and what to do next.' },
    ],
    relatedSlugs: ['automated-marketing-reporting-small-business', 'marketing-report-template', 'which-marketing-channels-small-business-prioritize', 'abandoned-cart-email-examples'],
    relatedTools: ['utm-builder', 'break-even-roas-calculator'],
  },
];

export const storeGuidePosts: BlogPost[] = drafts.map(publish);
