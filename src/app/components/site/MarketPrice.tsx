import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Kicker, Section } from "./ui";

/** Each vendor's lowest paid plan billed monthly, December 2026. The home page (home-2/index.html) shows the same list. */
const TOOLS = [
  ["semrush", "Semrush", "$139.95"],
  ["serpstat", "Serpstat", "$59"],
  ["majestic", "Majestic", "$49.99"],
  ["moz", "Moz", "$49"],
  ["spyfu", "SpyFu", "$39"],
];

/** The example receipt. A failed lookup is free. */
const LOOKUPS = [
  { what: "AI answers", logo: "chatgpt.webp", from: "ChatGPT" },
  { what: "Competitor ads", logo: "meta-ads.svg", from: "Meta" },
  { what: "Video comments", logo: "tiktok.svg", from: "TikTok" },
  { what: "Keyword volume", logo: "google.svg", from: "Google" },
  { what: "Failed lookup", logo: "reddit.svg", from: "Reddit", free: true },
  { what: "App reviews", logo: "app-store.svg", from: "App Store" },
  { what: "Viral posts", logo: "instagram.svg", from: "Instagram" },
];
/** Starter is $39 for 200 credits, the most a credit costs on any plan (PricingSection.tsx). Scale is $0.10. */
const CREDIT_USD = 0.2;
const usd = (credits: number) => `$${(credits * CREDIT_USD).toFixed(2)}`;
const ROWS = 5;
const STEP_MS = 1700;

function Receipt() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(ROWS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    let id = 0;
    const io = new IntersectionObserver((seen) => {
      window.clearInterval(id);
      if (seen[seen.length - 1]?.isIntersecting) id = window.setInterval(() => setN((k) => (k >= 40 ? ROWS : k + 1)), STEP_MS);
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  const all = Array.from({ length: n }, (_, i) => LOOKUPS[i % LOOKUPS.length]!);
  const total = all.filter((l) => !l.free).length;
  return (
    <div ref={ref} className="mi-slip" role="img" aria-label="Example receipt: each lookup costs 1 credit, about 20 cents, and a failed lookup is free.">
      <div aria-hidden="true">
        <p className="mi-slip-head"><span>Lookup</span><span>You pay</span></p>
        <ul>
          {all.slice(-ROWS - 1).map((l, i, shown) => (
            <li key={n - shown.length + i}>
              <b>{l.what}</b>
              <span><img src={`/home-2/logos/${l.logo}`} alt="" width={17} height={17} />{l.from}</span>
              <i>{l.free ? "" : "1 credit"}</i>
              <em className={l.free ? "free" : undefined}>{l.free ? "free" : usd(1)}</em>
            </li>
          ))}
        </ul>
        <p className="mi-slip-sum"><span>Total</span><b><small>{total} credits</small>{usd(total)}</b></p>
      </div>
    </div>
  );
}

/** What it costs: the separate tools on one side, a running receipt on the other. */
export function MarketPrice() {
  return (
    <Section id="price" tone="mist" aria-labelledby="price-heading">
      <Kicker>What it costs</Kicker>
      <h2 id="price-heading" className="lx-h2 mt-4">
        No data subscriptions, pay per lookup <span className="mi-from">From <span className="mi-px">1</span> credit</span>
      </h2>
      <div className="mi-pair mt-10 md:mt-12">
        <div>
          <h3>No tools to subscribe to</h3>
          <ul className="mi-tools">
            {TOOLS.map(([logo, name, price], i) => (
              <li key={name} style={{ "--i": i } as CSSProperties}>
                <img src={`/home-2/logos/${logo}.svg`} alt="" width={24} height={24} loading="lazy" />
                <b>{name}</b>
                <s>{price}<small>/mo</small></s>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="mi-go" aria-hidden="true">→</span>
          <h3>Pay per lookup</h3>
          <Receipt />
        </div>
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.55] text-[var(--lx-mute)]">
        Credits come with your Loraloop plan, from $39 a month. Most lookups cost 1 credit, and failed ones are free. One credit is about $0.20 on Starter, $0.14 on Pro and $0.10 on Scale; the example receipt uses Starter. Tool prices: each vendor's lowest paid plan billed monthly, December 2026.
      </p>
    </Section>
  );
}
