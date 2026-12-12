import { LoopVideo } from "./LoopVideo";
import { Heading, Kicker, Section } from "./ui";

import "../../../styles/market.css";

/** `video` is a file in public/video, rendered by video/render-lora.sh. */
export interface ViaCard {
  video: string;
  logo: string;
  name: string;
  text: string;
  /** What the video shows, for screen readers. */
  label: string;
  flip?: boolean;
}

/** Source: video/src/via-scenes.tsx. */
const APPS: ViaCard[] = [
  { video: "via-chatgpt", logo: "chatgpt.webp", name: "In ChatGPT", text: "Find out why AI recommends a rival, and how to change it.", label: "In ChatGPT, you ask why AI picks a rival. It uses Loraloop and shows the rival is named in more buying guides, Reddit threads and review sites. Example data." },
  { video: "via-claude", logo: "claude.svg", name: "In Claude", text: "See which competitor ads keep running, and try the idea behind them.", label: "In Claude, you ask which rival ads are working best. It uses Loraloop and shows three ads that have run for over a month. Example data.", flip: true },
  { video: "via-grok", logo: "grokbot.png", name: "In Grok bot", text: "Spot what is rising this week and turn it into a post.", label: "In Grok bot, you ask what to post this week. It uses Loraloop, shows searches going up and drafts a post. Example data.", flip: true },
  { video: "via-muse", logo: "muse.webp", name: "In Muse", text: "Find businesses worth talking to, with the reason why.", label: "In Muse, you ask for cafes in Austin to sell to. It uses Loraloop and lists the three that fit best. Example data." },
];

/** Large cards, one AI app each. On wide screens the clips sit high and low in turn. */
export function ViaCards({ cards }: { cards: ViaCard[] }) {
  return (
    <ul className="mi-via mt-10 md:mt-12">
      {cards.map((a) => (
        <li key={a.video} className={a.flip ? "flip" : undefined}>
          <div>
            <h3><img src={`/home-2/logos/${a.logo}`} alt="" width={30} height={30} loading="lazy" />{a.name}</h3>
            <p>{a.text}</p>
          </div>
          <LoopVideo name={a.video} label={a.label} simple width={1000} height={700} className="!aspect-[10/7] !rounded-[18px]" />
        </li>
      ))}
    </ul>
  );
}

/** The product at work inside four AI apps. */
export function MarketVia() {
  return (
    <Section id="your-ai" aria-labelledby="via-heading">
      <Kicker>In your own AI</Kicker>
      <Heading id="via-heading" className="mt-4 max-w-[820px]" lead="No new app to learn." rest="Ask in the one you already use." />
      <ViaCards cards={APPS} />
      <p className="mt-4 text-[12.5px] text-[var(--lx-mute)]">Videos show example data for a sample brand. Each AI app may look a little different.</p>
    </Section>
  );
}
