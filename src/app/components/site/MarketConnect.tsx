import { useRef, useState } from "react";
import { Heading, Kicker, Section, SIGNUP_URL } from "./ui";
import { translate } from "../../../i18n/site/text";

const LINE = translate("Help me connect Loraloop, an AI marketing tool, to this app. The guide is at https://loraloop.com/llms.txt. Show me the steps first and ask before you change anything.");

interface Tool {
  name: string;
  logo: string;
  /** What the tool does with the line, then what is left for you. */
  how: string;
  then: string;
  needsKey?: boolean;
  note?: string;
}

/** Same line and texts as "Pick your AI" on the home page (home-2/index.html). Change both together. */
const TOOLS: Tool[] = [
  { name: "Claude", logo: "claude.svg", how: "Claude reads the guide and shows you what to press.", then: "Log in to Loraloop when Claude asks, then allow access." },
  { name: "ChatGPT", logo: "chatgpt.webp", how: "ChatGPT reads the guide and shows you what to press.", then: "Log in to Loraloop when ChatGPT asks, then allow access.", note: "You need ChatGPT Plus, Pro or Business." },
  { name: "Grok bot", logo: "grok.svg", how: "Grok reads the guide and shows you what to press.", then: "Log in to Loraloop when Grok asks, then allow access.", note: "You need a paid Grok plan." },
  { name: "Muse", logo: "muse.webp", how: "Muse reads the guide and shows you what to press.", then: "Log in to Loraloop when Muse asks, then allow access." },
  { name: "Mausbot", logo: "mausbot.svg", how: "Mausbot reads the guide and shows you what to press.", then: "Log in to Loraloop when Mausbot asks, then allow access." },
  { name: "OpenClaw", logo: "openclaw-color.png", how: "OpenClaw reads the guide and sets itself up.", then: "Create an API key in Loraloop, then paste it when OpenClaw asks.", needsKey: true },
  { name: "Hermes", logo: "hermes.png", how: "Hermes reads the guide and sets itself up.", then: "Create an API key in Loraloop, then paste it when Hermes asks.", needsKey: true },
  { name: "Codex", logo: "codex-color.png", how: "Codex reads the guide and sets itself up.", then: "Create an API key in Loraloop, then paste it when Codex asks.", needsKey: true },
  { name: "Manus & more", logo: "manus.svg", how: "Your tool reads the guide and shows you what to press.", then: "Log in to Loraloop when your tool asks, then allow access." },
];

export function Copy({ text, label }: { text: string; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const [said, setSaid] = useState("Copy");
  const say = (t: string) => {
    setSaid(t);
    window.setTimeout(() => setSaid("Copy"), 1800);
  };
  const select = () => {
    if (ref.current) window.getSelection()?.selectAllChildren(ref.current);
    say("Select it");
  };
  return (
    <div className="mi-copy">
      <code ref={ref}>{text}</code>
      <button type="button" aria-label={`Copy ${label}`} onClick={() => (navigator.clipboard ? navigator.clipboard.writeText(text).then(() => say("Copied"), select) : select())}>
        <span aria-live="polite">{said}</span>
      </button>
    </div>
  );
}

/** Pick your AI, then paste one line into it. */
export function MarketConnect() {
  const [at, setAt] = useState(0);
  const t = TOOLS[at]!;
  return (
    <Section id="connect" tone="mist" aria-labelledby="connect-heading">
      <Kicker>Set it up</Kicker>
      <Heading id="connect-heading" className="mt-4 max-w-[820px]" lead="Pick your AI." rest="Connect it once." />
      <div className="mi-ways mt-8 md:mt-10" role="group" aria-label="Choose your AI tool">
        {TOOLS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <img src={`/home-2/logos/${x.logo}`} alt="" width={24} height={24} />
            {x.name}
          </button>
        ))}
      </div>
      <div className="mi-link mt-4">
        <div aria-live="polite">
          <h3>Paste this line</h3>
          <p>{t.how}</p>
        </div>
        <Copy text={LINE} label="the line" />
        <p className="mi-then">
          <span>{t.then}</span>{" "}
          {t.needsKey
            ? <a href="https://app.loraloop.com/settings" target="_blank" rel="noopener noreferrer">Get your key</a>
            : <a href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="market_connect">Create an account</a>}
        </p>
      </div>
      <p className="mi-note">{t.note}</p>
    </Section>
  );
}
