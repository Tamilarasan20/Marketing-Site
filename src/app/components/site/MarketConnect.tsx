import { Fragment, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Heading, Kicker, Section, SIGNUP_URL } from "./ui";
import { translate } from "../../../i18n/site/text";

const ADDRESS = "https://mcp.loraloop.com/api/mcp";
const FIRST_QUESTION = translate("Does AI recommend my brand?");
const logo = (file: string) => `/home-2/logos/${file}`;

interface Tool {
  name: string;
  logo: string;
  /** Step 1: what to do, then a button, the address to paste, or both. */
  title: string;
  how: string;
  open?: [label: string, href: string];
  paste?: boolean;
  /** Who asks you to sign in, in step 2. */
  asks: string;
  note?: string;
}

/** Same steps as "Pick your AI" on the home page (home-2/index.html). Change both together. */
const TOOLS: Tool[] = [
  { name: "Claude", logo: "claude.svg", title: "Add Loraloop to Claude", how: "The name and address are already filled in. Just press Add.", open: ["Open in Claude", `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Loraloop&connectorUrl=${encodeURIComponent(ADDRESS)}`], asks: "Claude" },
  { name: "ChatGPT", logo: "chatgpt.webp", title: "Create a connector", how: "In Settings, open Connectors, then Advanced. Turn on Developer Mode, press Create and paste this.", paste: true, asks: "ChatGPT", note: "You need ChatGPT Plus, Pro or Business." },
  { name: "Grok", logo: "grok.svg", title: "Add a custom connector", how: "Choose Custom, name it Loraloop and paste this address.", open: ["Open Grok", "https://grok.com/connectors"], paste: true, asks: "Grok", note: "You need a paid Grok plan." },
  { name: "Manus, others", logo: "manus.svg", title: "Add a custom connector", how: "Paste this address in your tool's connector or MCP settings.", paste: true, asks: "your tool" },
];

/** These set up in a different way, so their steps stay on the home page. */
const OTHERS = [["Muse", "muse.webp"], ["Mausbot", "mausbot.svg"], ["OpenClaw", "openclaw-color.png"], ["Hermes", "hermes.png"], ["Codex", "codex-color.png"]];

function Copy({ text, label }: { text: string; label: string }) {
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
      <code ref={ref}>{text.split(/(?=\/api)/).map((part, i) => <Fragment key={part}>{i > 0 && <wbr />}{part}</Fragment>)}</code>
      <button type="button" aria-label={`Copy ${label}`} onClick={() => (navigator.clipboard ? navigator.clipboard.writeText(text).then(() => say("Copied"), select) : select())}>
        <span aria-live="polite">{said}</span>
      </button>
    </div>
  );
}

/** Pick your AI, then three steps that match it. */
export function MarketConnect() {
  const [at, setAt] = useState(0);
  const t = TOOLS[at]!;
  return (
    <Section id="connect" tone="mist" aria-labelledby="connect-heading">
      <Kicker>Set it up</Kicker>
      <Heading id="connect-heading" className="mt-4 max-w-[820px]" lead="Pick your AI." rest="Connect in three steps." />
      <div className="mi-ways mt-8 md:mt-10" role="group" aria-label="Choose your AI tool">
        {TOOLS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <img src={logo(x.logo)} alt="" width={24} height={24} />
            {x.name}
          </button>
        ))}
      </div>
      <ol className="mi-steps mt-4">
        <li>
          <span className="mi-num">1</span>
          <h3>{t.title}</h3>
          <p>{t.how}</p>
          <div>
            {t.open && <a className={`mi-do${t.paste ? "" : " main"}`} href={t.open[1]} target="_blank" rel="noopener noreferrer">{t.open[0]}</a>}
            {t.paste && <Copy text={ADDRESS} label="the address" />}
          </div>
        </li>
        <li>
          <span className="mi-num">2</span>
          <h3>Sign in and approve</h3>
          <p>Log in to Loraloop when {t.asks} asks, then allow access.</p>
          <div><a className="mi-do" href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="market_connect">Create an account</a></div>
        </li>
        <li>
          <span className="mi-num">3</span>
          <h3>Ask your first question</h3>
          <p>Try this one. Connect your social accounts later, when you're ready to post.</p>
          <div><Copy text={FIRST_QUESTION} label="the question" /></div>
        </li>
      </ol>
      <p className="mi-note">{t.note}</p>
      {/* A plain link: the home page is its own HTML file. */}
      <a className="mi-others" href="/#connect">
        <span className="mi-faces">{OTHERS.map(([name, file]) => <img key={name} src={logo(file!)} alt="" width={26} height={26} loading="lazy" />)}</span>
        <span>Using Muse, Mausbot, OpenClaw, Hermes or Codex? <b>See the steps <ArrowRight className="inline size-4" aria-hidden="true" /></b></span>
      </a>
    </Section>
  );
}
