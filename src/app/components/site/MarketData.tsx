import { MARKET_GROUPS } from "../../data/marketData";
import { Heading, Kicker, Section } from "./ui";

/** What the product can look up: one row per kind of data, each opening with a question people ask. */
export function MarketData() {
  return (
    <Section id="data" tone="mist" aria-labelledby="data-heading">
      <Kicker>What your AI can look up</Kicker>
      <Heading id="data-heading" className="mt-4 max-w-[820px]" lead="The whole market," rest="through one connection." />
      <ul className="mi-data mt-10 md:mt-12">
        {MARKET_GROUPS.map((g) => (
          <li key={g.name}>
            <div className="mi-group">
              <h3>{g.name}</h3>
              <p className="mi-size">{g.size}</p>
              <p className="mi-example">“{g.ask}”</p>
            </div>
            <ul>
              {g.items.map(([logo, name, what]) => (
                <li key={name}>
                  <span className="mi-tile"><img src={`/home-2/logos/${logo}.svg`} alt="" width={24} height={24} loading="lazy" /></span>
                  <span><b>{name}</b><small>{what}</small></span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[15px] text-[var(--lx-slate)]">Plus Reddit, Facebook, Threads, Amazon, TikTok Shop and 80+ more.</p>
    </Section>
  );
}
