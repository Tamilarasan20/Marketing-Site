import { ViaCards, type ViaCard } from "./MarketVia";
import { Heading, Kicker, Section } from "./ui";

/** Source: video/src/shop-scenes.tsx. Real lookups from 12 December 2026. */
const CARDS: ViaCard[] = [
  { video: "shop-answers", logo: "chatgpt.webp", name: "In ChatGPT", text: "See if AI recommends you, who it puts first and why.", label: "In ChatGPT, you ask if it recommends poppi. It uses Loraloop and shows OLIPOP first, Simply Pop second and poppi third." },
  { video: "shop-ads", logo: "claude.svg", name: "In Claude", text: "See which competitor ads keep running, and what they share.", label: "In Claude, you ask which poppi ads have run the longest. It uses Loraloop and plays three ads that have run for seven months.", flip: true },
  { video: "shop-tiktok", logo: "grokbot.png", name: "In Grok bot", text: "Find the post that worked, then make your own version.", label: "In Grok bot, you ask what works for poppi on TikTok. It uses Loraloop, plays a slushy recipe with 27 million views and drafts a version for your brand.", flip: true },
  { video: "shop-launch", logo: "muse.webp", name: "In Muse", text: "Know what a competitor is launching while the ads are new.", label: "In Muse, you ask what poppi is pushing right now. It uses Loraloop and plays three Cranberry Fizz ads that started in November." },
];

/** The eCommerce and DTC page: what a shop can learn about a real brand from its own AI. */
export function ShopExamples() {
  return (
    <Section aria-labelledby="shop-heading">
      <Kicker>See it on a real brand</Kicker>
      <Heading id="shop-heading" className="mt-4 max-w-[820px]" lead="Know what your competitors do." rest="Ask in the AI you already use." />
      <ViaCards cards={CARDS} />
      <p className="mt-4 text-[12.5px] text-[var(--lx-mute)]">Real ads, posts and answers, looked up on December 12, 2026. Loraloop is not connected to poppi. Each AI app may look a little different.</p>
    </Section>
  );
}
