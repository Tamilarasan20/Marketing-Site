/** The /interactive-demo page: a sample Loraloop window with five chats. All numbers are examples. */

export interface DemoChat {
  id: string;
  name: string;
  role: string;
  img: string;
  /** Colour of the visitor's messages in this chat. White text sits on it. */
  tone: string;
  /** Sidebar group. The first chat stands alone at the top. */
  group?: string;
  ask: string;
  answer: string;
  card: { title: string; rows: { name: string; value: string }[] };
  approval: { title: string; detail: string; no: string; yes: string };
  approved: string;
  declined: string;
}

export const LIVE_DEMO = {
  path: "/interactive-demo",
  title: "Interactive AI Marketing Team Demo",
  description: "Try Loraloop in your browser. Open five sample chats, read what the AI marketing team prepared for a coffee store, and approve or decline each change.",
  h1: "Your whole marketing team in one window.",
  lead: "Read the work and try approving a task. It’s a sample store, so nothing goes live.",
  reply: "This is a sample chat, so I can’t answer that here. Connect your store and ask me again.",
};

export const DEMO_CHATS: DemoChat[] = [
  {
    id: "lora",
    name: "Lora",
    role: "Marketing lead",
    img: "/mascots/lora.webp",
    tone: "#15803d",
    ask: "Plan next week’s posts for the Cold Brew Kit.",
    answer: "Your how-to reels got 3x more saves than photos last month, so I planned three. The captions are written in your brand voice.",
    card: {
      title: "Next week",
      rows: [
        { name: "Cold brew in 3 steps", value: "Mon, 9:00 AM" },
        { name: "The right grind size", value: "Wed, 8:00 AM" },
        { name: "Weekend batch for four", value: "Fri, 9:00 AM" },
      ],
    },
    approval: { title: "Schedule 3 reels?", detail: "Instagram, TikTok and Facebook", no: "Not yet", yes: "Approve" },
    approved: "Scheduled. I’ll check the saves on Saturday and plan the next week from there.",
    declined: "No problem, nothing is scheduled. Tell me what to change and I’ll redo the plan.",
  },
  {
    id: "sam",
    name: "Sam",
    role: "Ads",
    img: "/mascots/sam.webp",
    tone: "#2563eb",
    group: "Get customers",
    ask: "My ads are burning money. What should I change?",
    answer: "One customer video brings in most of your orders on a quarter of the budget. I’d move money to it and keep the total at $640 a day.",
    card: {
      title: "Daily budget",
      rows: [
        { name: "Customer video", value: "$160 → $400" },
        { name: "Google Search", value: "$120 → $160" },
        { name: "Image carousel", value: "$320 → $80" },
        { name: "Unboxing clip", value: "$40 → paused" },
      ],
    },
    approval: { title: "Move $280 a day?", detail: "Meta and Google, same total spend", no: "Not yet", yes: "Approve" },
    approved: "Done. I’ll watch the cost per order and tell you tomorrow morning if it slips.",
    declined: "Okay, your budgets stay as they are. I’ll keep watching the numbers.",
  },
  {
    id: "sophie",
    name: "Sophie",
    role: "SEO and AI answers",
    img: "/mascots/sophie.webp",
    tone: "#7c3aed",
    group: "Get customers",
    ask: "Why did we drop on Google for “cold brew kit”?",
    answer: "Two competitors added brewing guides, and your page never says how long to steep. I rewrote it so Google and ChatGPT can quote a clear answer.",
    card: {
      title: "Cold Brew Kit page",
      rows: [
        { name: "Google position", value: "#9, was #3" },
        { name: "Added", value: "Steeping guide" },
        { name: "Added", value: "4 common questions" },
      ],
    },
    approval: { title: "Publish the new page?", detail: "To your Shopify store", no: "Not yet", yes: "Approve" },
    approved: "Published. Rankings take time to move, so I’ll check every morning and report back.",
    declined: "Okay, the draft stays unpublished. Tell me what to change and I’ll rewrite it.",
  },
  {
    id: "remy",
    name: "Remy",
    role: "Creators",
    img: "/mascots/remy.webp",
    tone: "#c2410c",
    group: "Get customers",
    ask: "Find creators for the Cold Brew Kit.",
    answer: "I searched coffee creators on Instagram and TikTok and kept three. Their followers are mostly in the US, and most look like real people.",
    card: {
      title: "Shortlist",
      rows: [
        { name: "Home barista, 42K", value: "91% real followers" },
        { name: "Slow mornings, 18K", value: "94% real followers" },
        { name: "Kitchen tests, 67K", value: "88% real followers" },
      ],
    },
    approval: { title: "Start this campaign?", detail: "3 creators, with a brief and a first message", no: "Not yet", yes: "Approve" },
    approved: "The brief and first messages are ready for you to send. Once they post, I’ll track the views and the cost per 1,000 views.",
    declined: "Okay, nothing is saved. Tell me who you’d rather reach and I’ll look again.",
  },
  {
    id: "elliot",
    name: "Elliot",
    role: "Email",
    img: "/mascots/elliot.webp",
    tone: "#be185d",
    group: "Bring them back",
    ask: "312 people left a cart this week. Can we win them back?",
    answer: "Yes. I drafted one short email with 20% off until Monday, and left out anyone who has already ordered.",
    card: {
      title: "You left something brewing",
      rows: [
        { name: "Goes to", value: "312 people" },
        { name: "Offer", value: "20% off until Monday" },
        { name: "Sends", value: "Today, 6:00 PM" },
      ],
    },
    approval: { title: "Send to 312 people?", detail: "From Klaviyo, today at 6:00 PM", no: "Not yet", yes: "Approve" },
    approved: "It goes out at 6:00 PM. You’ll have the opens and orders tomorrow morning.",
    declined: "Okay, it won’t be sent. The draft is here when you want it.",
  },
];
