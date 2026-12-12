import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button, Container, SIGNUP_URL } from "./ui";
import "../../../styles/market.css";

const logo = (file: string) => `/home-2/logos/${file}`;

interface Scene {
  tab: string;
  ai: string;
  aiLogo: string;
  ask: string;
  /** Keys of SOURCES that answer this question. */
  from: string[];
  title: string;
  rows: { name: string; note?: string; bar: number; value: string }[];
  tip: string;
}

/** Example questions and answers for a coffee brand. Every source named here must be in SOURCES. */
const SCENES: Scene[] = [
  {
    tab: "AI answers", ai: "Manus", aiLogo: "manus.svg", ask: "Does AI recommend my brand?", from: ["google", "chatgpt", "perplexity"],
    title: "Where you show up",
    rows: [{ name: "Google AI", bar: 92, value: "1st" }, { name: "ChatGPT", bar: 56, value: "3rd" }, { name: "Perplexity", bar: 4, value: "Not yet" }],
    tip: "Get into two buying guides.",
  },
  {
    tab: "Ads", ai: "Claude", aiLogo: "claude.svg", ask: "Which competitor ads have been running the longest?", from: ["meta-ads", "tiktok-ads", "google-ads"],
    title: "Longest-running ads",
    rows: [{ name: "Brand A", note: "Street taste test", bar: 92, value: "71 days" }, { name: "Brand B", note: "Founder on camera", bar: 60, value: "46 days" }, { name: "Brand C", note: "Cold brew at home", bar: 36, value: "28 days" }],
    tip: "Open with a taste test.",
  },
  {
    tab: "Reviews", ai: "ChatGPT", aiLogo: "chatgpt.webp", ask: "What do people dislike about my competitors?", from: ["trustpilot", "reddit", "app-store"],
    title: "Most common complaints",
    rows: [{ name: "Late delivery", bar: 86, value: "38%" }, { name: "Stale beans", bar: 54, value: "24%" }, { name: "Hard to cancel", bar: 43, value: "19%" }],
    tip: "Promise next-day delivery.",
  },
  {
    tab: "Keywords", ai: "Grok", aiLogo: "grokbot.png", ask: "What should I write about next?", from: ["google", "semrush", "moz"],
    title: "Searches you can win",
    rows: [{ name: "cold brew at home", note: "Easy", bar: 90, value: "8,900 a month" }, { name: "low acid coffee", note: "Easy", bar: 59, value: "5,800 a month" }, { name: "camping coffee", note: "Medium", bar: 42, value: "4,100 a month" }],
    tip: "Start with the cold brew guide.",
  },
  {
    tab: "Trends", ai: "Muse", aiLogo: "muse.webp", ask: "What is taking off in coffee this week?", from: ["tiktok", "instagram", "youtube"],
    title: "Rising this week",
    rows: [{ name: "Coffee with orange juice", bar: 92, value: "+210%" }, { name: "Brewing at camp", bar: 62, value: "+140%" }, { name: "Iced swaps", bar: 38, value: "+85%" }],
    tip: "Film the orange juice one first.",
  },
];

/** The sources around the mark, clockwise from the left. */
const SOURCES: { key: string; file?: string }[] = [
  { key: "reddit" }, { key: "meta-ads" }, { key: "google" }, { key: "tiktok" }, { key: "semrush" }, { key: "google-ads" }, { key: "perplexity" },
  { key: "instagram" }, { key: "app-store" }, { key: "moz" }, { key: "youtube" }, { key: "chatgpt", file: "chatgpt.webp" }, { key: "tiktok-ads" }, { key: "trustpilot" },
];

const W = 520;
const H = 440;
const ANGLES = [160, 137, 113, 90, 67, 43, 20, -20, -43, -67, -90, -113, -137, -160];
/** Two rings, so the sources read as a cloud and not a clock face. */
const SPOTS = SOURCES.map((s, i) => {
  const a = (ANGLES[i]! * Math.PI) / 180;
  const r = i % 2 ? 1 : 0.83;
  return { ...s, x: W / 2 + 222 * r * Math.cos(a), y: H / 2 - 184 * r * Math.sin(a) };
});

const STEP_MS = 5600;

/** Top of the Market Intelligence page: a question goes in, the sources light up, an answer comes out. */
export function MarketHero() {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(false);
  const hover = useRef(false);
  const s = SCENES[at]!;

  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (!document.hidden && !hover.current) setAt((k) => (k + 1) % SCENES.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [auto]);

  return (
    <section aria-labelledby="mi-heading" className="mi overflow-hidden pt-16">
      <Container>
        <div className="flex flex-col items-center pb-14 pt-14 text-center md:pb-20 md:pt-16">
          <p className="lx-kicker">Market Intelligence, by Loraloop</p>
          <h1 id="mi-heading" className="mi-h1 mt-5">
            See what's <span className="mi-px">working</span> in your market
          </h1>
          <p className="lx-lead mt-5 max-w-[610px]">See if AI recommends you, what competitors run and what customers want. Ask in your own AI, and Loraloop checks 150+ sources.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="market_hero">Get started</Button>
            <Button href="#connect" variant="secondary">Connect your AI</Button>
          </div>

          <div
            className="mi-stage mt-8 w-full text-left md:mt-10"
            onMouseEnter={() => { hover.current = true; }}
            onMouseLeave={() => { hover.current = false; }}
          >
            <div className="mi-card mi-ask" key={`ask-${at}`}>
              <p className="mi-who"><img src={logo(s.aiLogo)} alt="" width={28} height={28} />{s.ai}</p>
              <p className="mi-q">{s.ask}</p>
            </div>

            <div className="mi-cloud" aria-hidden="true">
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
                <path className="mi-main" d={`M0 ${H / 2}H${W}`} />
                {SPOTS.map((p) => <path key={p.key} className={s.from.includes(p.key) ? "on" : undefined} d={`M${W / 2} ${H / 2}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`} />)}
                <g key={at}>
                  <path className="mi-pulse" style={{ "--t": "0s" } as CSSProperties} pathLength={1} d={`M0 ${H / 2}H${W / 2}`} />
                  {SPOTS.filter((p) => s.from.includes(p.key)).map((p) => (
                    <path key={p.key} className="mi-pulse" style={{ "--t": ".55s" } as CSSProperties} pathLength={1} d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${W / 2} ${H / 2}`} />
                  ))}
                  <path className="mi-pulse" style={{ "--t": "1.1s" } as CSSProperties} pathLength={1} d={`M${W / 2} ${H / 2}H${W}`} />
                </g>
              </svg>
              {SPOTS.map((p) => (
                <span key={p.key} className={`mi-src${s.from.includes(p.key) ? " on" : ""}`} style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}>
                  <img src={logo(p.file ?? `${p.key}.svg`)} alt="" />
                </span>
              ))}
              <img className="mi-mark" src="/home-2/mark-3d.webp" alt="" width={417} height={440} />
            </div>

            <div className="mi-card mi-answer" key={`answer-${at}`}>
              <p className="mi-title">{s.title}</p>
              <ul>
                {s.rows.map((r, i) => (
                  <li key={r.name} style={{ "--i": i } as CSSProperties}>
                    <p><span>{r.name}{r.note && <small>{r.note}</small>}</span><b>{r.value}</b></p>
                    <i><i style={{ width: `${r.bar}%` }} /></i>
                  </li>
                ))}
              </ul>
              <p className="mi-tip"><b>Try this:</b> {s.tip}</p>
            </div>
          </div>

          <div className="mi-tabs mt-6" role="group" aria-label="Choose an example question">
            {SCENES.map((x, i) => (
              <button key={x.tab} type="button" aria-pressed={i === at} onClick={() => { setAuto(false); setAt(i); }}>{x.tab}</button>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-[var(--lx-mute)]">Example answers for a coffee brand.</p>
        </div>
      </Container>
    </section>
  );
}
