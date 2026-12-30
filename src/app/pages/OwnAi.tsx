import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, ChevronDown, KeyRound } from "lucide-react";
import { Copy } from "../components/site/MarketConnect";
import { CtaBand, FaqSection } from "../components/site/sections";
import { Button, Container, Heading, Section, SIGNUP_URL } from "../components/site/ui";
import { AI_ACCOUNTS, LORALOOP_CREDITS, OTHERS, OWN_AI, OWN_AI_FAQ, OWN_AI_FOR, OWN_AI_SAFETY, OWN_AI_VS, OWN_AI_WAYS } from "../data/ownAi";

import "../../styles/market.css";
import "../../styles/integrations.css";

/** A logo, or the name's capital letters where the site has no logo file for it. */
function Mark({ a, size, lazy }: { a: { name: string; logo: string }; size: number; lazy?: boolean }) {
  if (!a.logo) return <b className="ow-mark" aria-hidden="true">{a.name.replace(/[^A-Z]/g, "")}</b>;
  return <img src={a.logo === "loraloop" ? "/loraloop-icon.svg" : `/home-2/logos/${a.logo}`} alt="" width={size} height={size} loading={lazy ? "lazy" : undefined} />;
}

/** The app's own model menu: Loraloop credits first, then the AI accounts a brand adds with its key. */
function ModelMenu() {
  const choices = [LORALOOP_CREDITS, ...AI_ACCOUNTS];
  const [ai, setAi] = useState<(typeof choices)[number]>(AI_ACCOUNTS[0]!);
  const [model, setModel] = useState(ai.models[0]!);
  const own = AI_ACCOUNTS.find((a) => a.name === ai.name) ?? null;
  return (
    <>
      <p className="ow-head">
        <img src="/agents/lora.webp" alt="" width={28} height={28} />
        <b>Lora</b>
        <span><i><Mark a={ai} size={14} /></i>{model}<ChevronDown aria-hidden="true" /></span>
      </p>
      <div className="ow-menu">
        <div className="ow-rail" role="group" aria-label="Choose an AI">
          {choices.map((a) => (
            <button key={a.name} type="button" aria-pressed={a === ai} aria-label={a.name} title={a.name} onClick={() => { setAi(a); setModel(a.models[0]!); }}>
              <Mark a={a} size={20} />
              {AI_ACCOUNTS.some((x) => x === a && !x.plan) && <KeyRound aria-hidden="true" />}
            </button>
          ))}
          <small>+ others</small>
        </div>
        <div className="ow-models">
          <b>{ai.name}{own && <em>{own.plan ? "Signed in" : "Key added"}</em>}</b>
          <small>{own ? "Your own account" : "Automatic picks the best model for you"}</small>
          <ul>
            {ai.models.map((m, i) => (
              <li key={m}>
                <button type="button" aria-pressed={m === model} onClick={() => setModel(m)}>
                  <i>{m === model && <Check aria-hidden="true" />}</i>{m}{i === 0 && <em>Default</em>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="ow-bill" aria-live="polite">
        <span>{!own ? "Runs on Loraloop’s AI" : own.plan ? `Signed in with your ${own.name} subscription` : `Runs on your ${own.by} API key`}</span>
        <b>{!own ? "Uses Loraloop credits" : own.plan ? "Your plan’s usage · 0 credits" : "0 Loraloop credits"}</b>
      </p>
    </>
  );
}

function OwnAiPicture() {
  return <div className="ig-chat"><ModelMenu /></div>;
}

/** /bring-your-own-ai. The texts are in data/ownAi.ts. */
export default function OwnAi() {
  useEffect(() => {
    document.title = `${OWN_AI.title} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <section aria-labelledby="ow-hero" className="pt-20 md:pt-28">
        <Container>
          <div className="ig-hero">
            <div className="min-w-0">
              <Heading as="h1" id="ow-hero" display lead={OWN_AI.h1Lead.replace("own AI", "own\u00a0AI")} rest={OWN_AI.h1Rest} />
              <p className="lx-lead mt-5 max-w-[540px]">{OWN_AI.answer}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location="own_ai_hero">Get started</Button>
                <Button to="/pricing" variant="secondary" data-ml-goal="pricing_click" data-ml-goal-location="own_ai_hero">See pricing</Button>
              </div>
              <p className="mt-3 text-[14px] text-[var(--lx-slate)]">{OWN_AI.plans}</p>
            </div>
            <div className="min-w-0">
              <OwnAiPicture />
              <p className="ig-note">Example. Pick an AI to see what changes.</p>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="mist" id="ways" aria-labelledby="ow-ways">
        <Heading id="ow-ways" className="max-w-[820px]" lead="How it works." rest="Sign in, then chat." />
        <ul className="ow-ways">
          {OWN_AI_WAYS.map((w, n) => {
            const apps = w.apps.length > 4 ? w.apps.filter((a) => !AI_ACCOUNTS.some((x) => x.name === a.name && x.plan)) : w.apps;
            const logos = <span className="ow-logos" aria-hidden="true">{apps.map((a) => (a === OTHERS ? <span key={a.name} className="ow-others">+ others</span> : <span key={a.name} className="mi-tile"><Mark a={a} size={24} /></span>))}</span>;
            const steps = (
              <ol>
                {w.steps.map((s, i) => (
                  <li key={s.text}>
                    <span className="lx-mono">{i + 1}</span>
                    <div><p>{s.text}</p>{s.copy && <Copy text={s.copy} label="the setup line" />}</div>
                  </li>
                ))}
              </ol>
            );
            return n === 0 ? (
              <li key={w.title}>
                {logos}
                <h3>{w.title}</h3>
                {steps}
                <p className="ow-small">{OWN_AI.credits}</p>
              </li>
            ) : (
              <li key={w.title}>
                <details>
                  <summary>{logos}<span><b>{w.title}</b><small>{w.fits}</small></span><ChevronDown aria-hidden="true" /></summary>
                  {steps}
                  <p className="ow-small">{w.note} Uses Loraloop credits: {w.ours.charAt(0).toLowerCase() + w.ours.slice(1)}.</p>
                </details>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="compare" aria-labelledby="ow-vs">
        <Heading id="ow-vs" className="max-w-[820px]" lead="Other tools sell you AI credits." rest="Loraloop runs on the AI you already pay for." />
        <table className="ow-vs">
          <thead><tr><td /><th scope="col">{OWN_AI_VS.them}</th><th scope="col">Loraloop</th></tr></thead>
          <tbody>
            {OWN_AI_VS.rows.map(([what, them, us]) => (
              <tr key={what}><th scope="row">{what}</th><td data-col={OWN_AI_VS.them}>{them}</td><td data-col="Loraloop">{us}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="ow-vs-note">{OWN_AI_VS.note}</p>
      </Section>

      <Section tone="mist" aria-labelledby="ow-for">
        <Heading id="ow-for" className="max-w-[820px]" lead="Your AI, with your numbers." rest="Pick what you do." />
        <ul className="ow-for">
          {OWN_AI_FOR.map((x) => (
            <li key={x.to}>
              <Link to={x.to} data-ml-goal="own_ai_audience" data-ml-goal-location={x.to}>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <q>{x.ask}</q>
                <span className="ig-go">See how it works<ArrowRight aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="keys" aria-labelledby="ow-keys">
        <Heading id="ow-keys" className="max-w-[820px]" lead="Prefer an API key?" rest="Get one from any of these." />
        <ul className="ow-keys">
          {AI_ACCOUNTS.map((x) => (
            <li key={x.name}>
              <a href={`https://${x.keyPage}`} target="_blank" rel="noopener noreferrer">
                <span className="mi-tile"><Mark a={x} size={24} lazy /></span>
                <span><b>{x.name}</b><small>{x.by === x.name ? "Many models, one key" : x.by}</small></span>
              </a>
            </li>
          ))}
          <li><span><b>{OTHERS.name}</b><small>More in the app</small></span></li>
        </ul>
        <ul className="ig-control" data-wide>
          {OWN_AI_SAFETY.map((x) => <li key={x.title}><b>{x.title}</b> {x.text}</li>)}
        </ul>
      </Section>

      <FaqSection items={OWN_AI_FAQ} />
      <CtaBand lead="Use the AI you trust." rest="Loraloop brings the marketing." location="own_ai_cta" />
    </div>
  );
}
