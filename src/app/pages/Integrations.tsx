import { useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Copy, MarketConnect } from "../components/site/MarketConnect";
import { CtaBand, FaqSection } from "../components/site/sections";
import { Button, Container, Heading, Kicker, Section, SIGNUP_URL, Mascot } from "../components/site/ui";
import { CLAUDE_ADD_URL, HUB, INTEGRATION_PAGES, integrationPath, MCP_URL, TOOL_GROUPS } from "../data/integrations";

import "../../styles/market.css";
import "../../styles/integrations.css";

/** The picture: AI apps on the left, Loraloop in the middle, your tools threaded on three lines. On phones it turns a quarter, so x and y swap. */
const APPS = ["claude.svg", "chatgpt.webp", "muse.webp", "grokbot.png"].map((logo, i) => ({ logo, x: 8, y: 14 + i * 24 }));
const LINES = [
  ["meta-ads.svg", "google-ads.svg", "tiktok-ads.svg", "microsoft-ads.svg"],
  ["instagram.svg", "tiktok.svg", "linkedin.svg", "youtube.svg"],
  ["search-console.svg", "wordpress.svg", "shopify.svg", "klaviyo.svg"],
].map((logos, i) => ({ y: 18 + i * 32, tools: logos.map((logo, k) => ({ logo, x: 62 + k * 11 })) }));

function Lines({ turned }: { turned?: boolean }) {
  const at = (x: number, y: number) => (turned ? `${y} ${x}` : `${x} ${y}`);
  const paths = [
    ...APPS.map(({ x, y }) => `M${at(x, y)}C${at(24, y)} ${at(22, 50)} ${at(38, 50)}`),
    ...LINES.map(({ y }) => `M${at(38, 50)}C${at(50, 50)} ${at(48, y)} ${at(62, y)}L${at(95, y)}`),
  ];
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={turned ? "ig-turned" : "ig-flat"}>
      {paths.map((d) => <path key={d} d={d} />)}
      {paths.map((d, i) => <path key={d} d={d} pathLength={1} className="ig-pulse" style={{ animationDelay: `${i < 4 ? i * 0.9 : 0.8 + (i - 4) * 1.2}s` }} />)}
    </svg>
  );
}

const spot = (x: number, y: number) => ({ "--x": `${x}%`, "--y": `${y}%` }) as React.CSSProperties;

function IntegrationMap() {
  return (
    <div className="ig-map" role="img" aria-label="Claude, ChatGPT, Muse and Grok connect to Loraloop, and Loraloop connects to your ad accounts, social accounts, website, store and email.">
      <Lines />
      <Lines turned />
      {APPS.map((a) => <span key={a.logo} className="ig-dot" style={spot(a.x, a.y)}><img src={`/home-2/logos/${a.logo}`} alt="" /></span>)}
      <span className="ig-dot ig-mid" style={spot(38, 50)}><img src="/home-2/favicon.svg" alt="" /></span>
      {LINES.flatMap((l) => l.tools.map((t) => <span key={t.logo} className="ig-dot" style={spot(t.x, l.y)}><img src={`/home-2/logos/${t.logo}`} alt="" /></span>))}
    </div>
  );
}

/** /integrations: one address for every AI app, and what it reaches. */
export default function Integrations() {
  useEffect(() => {
    document.title = `${HUB.title} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <section aria-labelledby="ig-hub" className="pt-20 md:pt-24">
        <Container>
          <div className="ig-hub">
            <Mascot name="lora" className="mx-auto mb-5" />
              <Kicker>MCP and integrations</Kicker>
            <Heading as="h1" id="ig-hub" display className="mt-5" lead={HUB.h1Lead} rest={HUB.h1Rest} />
            <p className="lx-lead mt-5 max-w-[620px]">{HUB.answer}</p>
            <div className="ig-address"><Copy text={MCP_URL} label="the MCP address" /></div>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location="integrations_hero">Get started</Button>
              <Button href={CLAUDE_ADD_URL} variant="secondary" target="_blank" rel="noopener noreferrer" data-ml-goal="connect_click" data-ml-goal-location="integrations">Add to Claude</Button>
            </div>
          </div>
          <IntegrationMap />
        </Container>
      </section>

      <Section aria-labelledby="ig-apps">
        <Heading id="ig-apps" className="max-w-[820px]" lead="Start with the app" rest="you already have open." />
        <ul className="ig-apps">
          {INTEGRATION_PAGES.map((p) => (
            <li key={p.slug}>
              <Link to={integrationPath(p)}>
                <span className="mi-tile"><img src={`/home-2/logos/${p.logo}`} alt="" width={24} height={24} /></span>
                <h3>{p.name}</h3>
                <p>{p.card}</p>
                <span className="ig-go">{p.store ? "Connect your store" : `Connect ${p.name}`}<ArrowRight aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="ig-tip">Have your own API key? Loraloop’s agents can run on it. <Link to="/bring-your-own-ai" className="text-[var(--lx-ink)] underline underline-offset-4">Bring your own AI</Link></p>
      </Section>

      <Section id="tools" tone="mist" aria-labelledby="ig-tools">
        <Kicker>What it reaches</Kicker>
        <Heading id="ig-tools" className="mt-4 max-w-[820px]" lead="Ads, social, search, store and email." rest="Ask about any of them." />
        <ul className="mi-data ig-tools mt-10 md:mt-12">
          {TOOL_GROUPS.map((g) => (
            <li key={g.name}>
              <div className="mi-group">
                <h3>{g.name}</h3>
                <p className="mi-size">{g.size}</p>
                <p className="mi-example">“{g.ask}”</p>
              </div>
              <ul>
                {g.items.map(([logo, name, does]) => (
                  <li key={name}>
                    <span className="mi-tile"><img src={`/home-2/logos/${logo}`} alt="" width={24} height={24} loading="lazy" /></span>
                    <span><b>{name}</b><small>{does}</small></span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-[var(--lx-slate)]">Plus 4,000+ more. If you use it for marketing, you can probably connect it.</p>
      </Section>

      <MarketConnect />
      <FaqSection items={HUB.faq} />
      <CtaBand lead="One address." rest="Every marketing tool you use." location="integrations_cta" />
    </div>
  );
}
