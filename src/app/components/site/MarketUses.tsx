import { LoopVideo } from "./LoopVideo";
import { CARD_VIDEO } from "./LoraShowcase";
import { Heading, Kicker, Section, SWIPE_ROW } from "./ui";
import { cn } from "../ui/utils";

/** `video` is a file in public/video. Source: video/src/market-scenes.tsx, rendered by video/render-lora.sh. */
const USES = [
  { video: "market-answers", title: "Know when AI recommends you.", rest: "Check ChatGPT, Perplexity, Google and Grok, and see which pages they quote.", label: "You ask when AI recommends your coffee. A table shows four questions across four AI tools, then the pages they quote." },
  { video: "market-viral", title: "See what is going viral.", rest: "Find the posts that took off in your market, and why they worked.", label: "You ask for coffee videos that blew up this week. Three come back, and the best one is split into its hook, twist and payoff." },
  { video: "market-reviews", title: "Hear what customers complain about.", rest: "Thousands of reviews, sorted into a few clear themes.", label: "You ask what people dislike about cold brew. The answer groups 2,480 reviews into three complaints, with quotes and a line for your next ad." },
  { video: "market-rival", title: "Copy how a competitor grew.", rest: "The moves behind their growth, and which one to try first.", label: "You ask how your biggest rival grew this year. A chart marks three moves and picks the one to copy first." },
];

/** What people use Market Intelligence for: four questions, each answered in a short video. */
export function MarketUses() {
  return (
    <Section id="uses" aria-labelledby="uses-heading">
      <Kicker>What people use it for</Kicker>
      <Heading id="uses-heading" className="mt-4 max-w-[820px]" lead="Ask a question." rest="Get something you can use today." />
      <ul className={cn("mt-8 grid gap-4 sm:mt-10 md:mt-12 md:grid-cols-2", SWIPE_ROW)}>
        {USES.map((u) => (
          <li key={u.video} className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[var(--lx-line)] bg-[var(--lx-mist)]">
            <h3 className="p-6 text-[20px] font-normal leading-[1.35] tracking-[-0.015em] md:p-7">
              <span className="font-medium">{u.title}</span> <span className="text-[var(--lx-slate)]">{u.rest}</span>
            </h3>
            <LoopVideo name={u.video} label={`${u.label} Example data.`} simple width={1000} height={720} className={`${CARD_VIDEO} !aspect-[25/18]`} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12.5px] text-[var(--lx-mute)]">Videos show example data for a sample brand.</p>
    </Section>
  );
}
