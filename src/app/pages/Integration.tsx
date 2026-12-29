import { BuyerActions, BuyerClose } from "../components/site/BuyerOffer";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Check, Copy as CopyIcon } from "lucide-react";
import { AiChat } from "../components/site/AiChat";
import { LoopVideo } from "../components/site/LoopVideo";
import { Copy } from "../components/site/MarketConnect";
import { ShopExamples } from "../components/site/ShopExamples";
import { CtaBand, FaqSection } from "../components/site/sections";
import { Button, Container, Heading, Section, SIGNUP_URL } from "../components/site/ui";
import { INTEGRATION_PAGES, integrationBySlug, integrationPath, type Prompt } from "../data/integrations";
import NotFound from "./NotFound";

import "../../styles/market.css";
import "../../styles/integrations.css";

const CONTROL = [
  { title: "Money waits for you.", text: "Anything that adds ad spend needs your OK first." },
  { title: "So do AI pictures and videos.", text: "You see every ad picture and video before it is used." },
  { title: "Your limits hold.", text: "Set the most Loraloop may spend. It cannot go over or change the limit itself." },
  { title: "You can look back.", text: "Every change is logged with who asked for it and what happened." },
];

/** A question to try. Pressing the card copies it. */
function PromptCard({ job, text }: Prompt) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }, () => {});
  return (
    <li>
      <button type="button" onClick={copy} className="ig-prompt">
        <span className="ig-job">{job}<i aria-live="polite">{copied ? <><Check aria-hidden="true" />Copied</> : <><CopyIcon aria-hidden="true" />Copy</>}</i></span>
        <span>{text}</span>
      </button>
    </li>
  );
}

/** /integrations/claude, /chatgpt, /muse, /shopify and /woocommerce. The texts are in data/integrations.ts. */
export default function Integration() {
  const { slug } = useParams();
  const p = integrationBySlug(slug);
  useEffect(() => {
    if (p) document.title = `${p.title} | Loraloop`;
  }, [p]);
  if (!p) return <NotFound />;
  const store = p.slug === "shopify" || p.slug === "woocommerce" ? p.slug : null;
  const place = `integration_${p.slug}`;
  // A store page has no chat app of its own, so its example runs in Claude.
  const app = p.store ? integrationBySlug("claude")! : p;
  const steps = (
      <Section aria-labelledby="ig-steps" id="steps">
        <Heading id="ig-steps" className="max-w-[820px]" lead={p.stepsLead} rest={p.stepsRest} />
        <ol className="ig-steps">
          {p.steps.map((s, i) => (
            <li key={s.title}>
              <span className="lx-mono">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.copy && <Copy text={s.copy} label={s.title} />}
            </li>
          ))}
        </ol>
        {p.stepsNote && <p className="ig-tip">{p.stepsNote}</p>}
        {!p.store && <p className="ig-tip">Want Loraloop’s own agents to think with {p.name} too? <Link to="/bring-your-own-ai" className="text-[var(--lx-ink)] underline underline-offset-4">Bring your own AI key</Link></p>}
      </Section>
  );

  return (
    <div className="lx lx-green" key={p.slug}>
      <section aria-labelledby="ig-hero" className="pt-20 md:pt-28">
        <Container>
          <div className={store ? "ig-hero buyer-store" : "ig-hero"}>
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="ig-crumb"><Link to="/integrations">Integrations</Link><span aria-hidden="true">/</span>{p.name}</nav>
              <div className="ig-pair" aria-hidden="true">
                <span><img src={`/home-2/logos/${p.logo}`} alt="" width={30} height={30} /></span>
                <i />
                <span><img src="/home-2/favicon.svg" alt="" width={30} height={30} /></span>
              </div>
              <Heading as="h1" id="ig-hero" display className="mt-6" lead={p.h1Lead} rest={p.h1Rest} />
              <p className="lx-lead mt-5 max-w-[540px]">{p.answer}</p>
              {store ? <BuyerActions buyer={store} /> : (
                <>
                  <div className="ig-paste">
                    <h2>{p.copy.title}</h2>
                    <Copy text={p.copy.text} label="the text to paste" />
                    <p>{p.copy.then}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location={`${place}_hero`}>Get started</Button>
                    {p.add && <Button href={p.add.href} variant="secondary" target="_blank" rel="noopener noreferrer" data-ml-goal="connect_click" data-ml-goal-location={place}>{p.add.label}</Button>}
                  </div>
                  <p className="mt-3 text-[14px] text-[var(--lx-slate)]">Needs a Loraloop account. Plans start at $39 a month.</p>
                </>
              )}
            </div>
            <div className="min-w-0">
              <AiChat audience={store ?? undefined} name={app.name} logo={app.logo} chats={p.chats} />
              <p className="ig-note">Example data. Press the button to see what happens next.</p>
            </div>
          </div>
        </Container>
      </section>

      {store && steps}

      {p.slug === "shopify" && <ShopExamples />}

      {p.access && (
        <Section aria-labelledby="ig-access">
          <Heading id="ig-access" className="max-w-[820px]" lead={p.access.lead} rest={p.access.rest} />
          <ul className="ig-control" data-wide>
            {p.access.items.map((x) => <li key={x.title}><b>{x.title}</b> {x.text}</li>)}
          </ul>
        </Section>
      )}

      <Section tone="mist" aria-labelledby="ig-prompts">
        <Heading id="ig-prompts" className="max-w-[820px]" lead={p.promptsLead} rest={p.promptsRest} />
        <ul className="ig-prompts">{p.prompts.map((x) => <PromptCard key={x.job} {...x} />)}</ul>
      </Section>

      {!store && steps}

      <Section tone="mist" aria-labelledby="ig-control">
        <div className={p.video ? "ig-split" : undefined}>
          <div className="min-w-0">
            <Heading id="ig-control" className="max-w-[720px]" lead="Your AI does the work." rest="You keep the last word." />
            <ul className="ig-control" data-wide={!p.video || undefined}>
              {CONTROL.map((c) => <li key={c.title}><b>{c.title}</b> {c.text}</li>)}
            </ul>
          </div>
          {p.video && (
            <figure className="min-w-0">
              <LoopVideo name={p.video.name} label={`${p.video.label} Example data.`} simple width={1000} height={700} className="!aspect-[10/7] !rounded-[22px] border border-[var(--lx-line)]" />
              <figcaption className="ig-note">Loraloop working inside {p.name}. Example data.</figcaption>
            </figure>
          )}
        </div>
      </Section>

      <FaqSection items={p.faq} />

      <Section tone="mist" aria-labelledby="ig-more">
        <Heading id="ig-more" lead="Also works with" rest="the rest of your tools." />
        <ul className="ig-more">
          {INTEGRATION_PAGES.filter((o) => o !== p).map((o) => (
            <li key={o.slug}>
              <Link to={integrationPath(o)}>
                <span className="mi-tile"><img src={`/home-2/logos/${o.logo}`} alt="" width={24} height={24} /></span>
                <span><b>{o.name}</b><small>{o.h1Lead} {o.h1Rest}</small></span>
              </Link>
            </li>
          ))}
          <li>
            <Link to="/integrations">
              <span className="mi-tile"><img src="/home-2/favicon.svg" alt="" width={24} height={24} /></span>
              <span><b>All integrations</b><small>Ads, social, search, store and email.</small></span>
            </Link>
          </li>
        </ul>
      </Section>

      {store ? <BuyerClose buyer={store} /> : <CtaBand lead="Connect it once." rest="Ask for anything after." location={`${place}_cta`} />}
    </div>
  );
}
