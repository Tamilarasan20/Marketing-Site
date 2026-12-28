import { Heading, Kicker, Section, SWIPE_ROW } from "./ui";
import { LoopVideo } from "./LoopVideo";
import { cn } from "../ui/utils";

interface Card {
  /** File name in public/video. Source: video/src/lora-scenes.tsx, rendered by video/render-lora.sh. */
  video: string;
  wide?: boolean;
  title: string;
  rest: string;
  /** What the video shows, for screen readers. */
  label: string;
}

const CARDS: Card[] = [
  { video: "lora-social", wide: true, title: "A week of posts, ready on Monday.", rest: "Lora writes them and picks the times. You approve them in one click.", label: "Lora fills next week's calendar with five posts, then schedules them once you approve." },
  { video: "lora-ads", title: "Ad money goes to what works.", rest: "Checked every morning on Meta, Google and TikTok.", label: "Lora suggests moving $120 a day to the winning ads and waits for your approval." },
  { video: "lora-search", title: "Found on Google and in AI answers.", rest: "Articles written, scored and published to your site.", label: "Lora writes an article, you publish it, and two weeks later Google, ChatGPT and Perplexity name the brand." },
  { video: "lora-own-ai", wide: true, title: "Works inside your own AI.", rest: "Ask what needs your OK in Claude, ChatGPT, Grok or Manus, and approve it there.", label: "You ask your own AI what needs approval, approve three items, and they go live in your accounts." },
  { video: "lora-brief", wide: true, title: "One brief every morning.", rest: "What happened yesterday, and the few things worth doing today.", label: "The morning brief shows yesterday's sales and three suggestions, each with an approve button." },
  { video: "lora-email", title: "Emails that bring people back.", rest: "Welcome, cart and win-back emails in Klaviyo or Mailchimp.", label: "Lora builds a cart reminder in Klaviyo and you switch it on." },
  { video: "lora-plan", title: "A plan built from your numbers.", rest: "Connect your store and accounts. Lora sets the goal, the budget and the first jobs.", label: "Lora reads five connected accounts and writes a 90-day plan." },
  { video: "lora-competitors", wide: true, title: "Know when a competitor moves.", rest: "New launches, ad spend and their best ideas, with a reply ready to go.", label: "Lora tracks three competitors, spots a new launch and drafts a counter-offer." },
];

/** A video that fills the bottom of a card. The mask hides the seam: a browser may show the video's green a shade off the card's. */
export const CARD_VIDEO = "mt-auto !rounded-none !bg-transparent [mask-image:linear-gradient(transparent,#000_9px)]";

/** Large cards that each play one short video of the product at work. */
export function LoraShowcase({ kicker, lead, rest }: { kicker: string; lead: string; rest: string }) {
  return (
    <Section aria-labelledby="product-heading">
      <Kicker>{kicker}</Kicker>
      <Heading id="product-heading" className="mt-4 max-w-[820px]" lead={lead} rest={rest} />
      {/* 13 + 8 columns match the videos' shapes (1300 and 800 wide, both 800 tall), so a row lines up. */}
      <ul className={cn("mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-[repeat(21,minmax(0,1fr))]", SWIPE_ROW)}>
        {CARDS.map((c) => (
          <li
            key={c.video}
            className={cn("flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[var(--lx-line)] bg-[var(--lx-mist)]", c.wide ? "lg:[grid-column:span_13]" : "lg:[grid-column:span_8]")}
          >
            <div className="p-6 md:p-7">
              <h3 className="text-[20px] font-normal leading-[1.35] tracking-[-0.02em]">
                <span className="font-medium">{c.title}</span> <span className="text-[var(--lx-slate)]">{c.rest}</span>
              </h3>
            </div>
            {/* Phones and tablets show a wide video as a square, cropped from the right. */}
            <LoopVideo
              name={c.video}
              label={`${c.label} Example data.`}
              simple
              width={c.wide ? 1300 : 800}
              height={800}
              className={cn(
                CARD_VIDEO,
                "!aspect-square [&>img]:object-left [&>video]:object-left",
                c.wide && "lg:!aspect-[13/8]",
              )}
            />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12.5px] text-[var(--lx-mute)]">Videos show example data for a sample brand.</p>
    </Section>
  );
}
