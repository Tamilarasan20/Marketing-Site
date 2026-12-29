import { useEffect, useId, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Clock, Minus } from "lucide-react";
import { EnterpriseScenes } from "../components/site/EnterpriseScenes";
import { FaqSection } from "../components/site/sections";
import { Button, Container, Heading, Kicker, Section } from "../components/site/ui";
import { BRANDS, ENTERPRISE, ENTERPRISE_FAQ, ENTERPRISE_META, INCLUDED, RIGHTS, ROLES, ROLLOUT, RULES, SECURITY } from "../data/enterprise";
import { DEMO_X_URL, useDemoRequest } from "../hooks/useDemoRequest";

import "../../styles/integrations.css";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** One email field, then a link to X to set a time for the call. */
function DemoForm({ location }: { location: string }) {
  const { email, setEmail, status, error, submit, trackX } = useDemoRequest(location);
  const id = useId();
  if (status === "done") {
    return (
      <div className="en-sent" role="status">
        <Check aria-hidden="true" />
        <p>
          Thanks! Set a time with us on X.
          <small>Not on X? We’ll email {email.trim()} within one working day.</small>
        </p>
        <a href={DEMO_X_URL} target="_blank" rel="noopener noreferrer" onClick={trackX}>Message us on X</a>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="en-form">
      <label htmlFor={id} className="sr-only">Work email</label>
      <input
        id={id}
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {/* Hidden from people, filled by bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "saving"}>{status === "saving" ? "Sending…" : "Book a demo"}</button>
      {error && <p id={`${id}-error`} role="alert">{error}</p>}
    </form>
  );
}

/** Every brand on one screen: money against its limit, what waits for a person, what is done. */
function BrandBoard() {
  const [at, setAt] = useState(0);
  return (
    <div className="en-board">
      <div className="en-brands" role="group" aria-label="Example brands">
        {BRANDS.map((b, i) => (
          <button key={b.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <span className="en-name"><b>{b.name}</b><small>{b.region}</small></span>
            <span className="en-spend">
              <span><b>{money(b.spent)}</b> of {money(b.limit)} ad limit</span>
              <i><i style={{ width: `${(b.spent / b.limit) * 100}%` }} /></i>
            </span>
            <span className="en-count">{b.waiting.length} waiting</span>
          </button>
        ))}
      </div>
      <div className="en-detail">
        {BRANDS.map((b, i) => (
          <div key={b.name} data-on={i === at || undefined} aria-hidden={i !== at}>
            <h3>Waiting for a person</h3>
            <ul>{b.waiting.map((t) => <li key={t}><Clock aria-hidden="true" />{t}</li>)}</ul>
            <h3>Done today</h3>
            <ul>{b.done.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** /enterprise. The texts are in data/enterprise.ts. */
export default function Enterprise() {
  useEffect(() => {
    document.title = `${ENTERPRISE_META.title} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <section aria-labelledby="en-hero" className="pt-20 md:pt-28">
        <Container>
          <div className="en-hero">
            <Kicker>Loraloop Enterprise</Kicker>
            <Heading as="h1" id="en-hero" display className="mt-5" lead={ENTERPRISE.h1Lead} rest={ENTERPRISE.h1Rest} />
            <p className="lx-lead mt-5 max-w-[600px]">{ENTERPRISE.answer}</p>
            <DemoForm location="enterprise_hero" />
          </div>
          <BrandBoard />
          <p className="ig-note text-center">Example brands and numbers. Press a brand to see its day.</p>
        </Container>
      </section>

      <Section aria-labelledby="en-day" id="work">
        <Heading id="en-day" className="max-w-[820px]" lead="A normal day," rest="run by Loraloop." />
        <EnterpriseScenes />
        <p className="ig-note">Example brands and numbers.</p>
      </Section>

      <Section tone="mist" aria-labelledby="en-rules" id="control">
        <Heading id="en-rules" className="max-w-[820px]" lead="It works on its own." rest="Inside the lines you draw." />
        <ul className="en-rules">
          {RULES.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ul>
        <p className="ig-tip">One emergency stop holds every agent in a workspace.</p>
      </Section>

      <Section aria-labelledby="en-roles">
        <div className="ig-split">
          <div className="min-w-0">
            <Heading id="en-roles" lead="The right people" rest="see the right brands." />
            <p className="lx-lead mt-5 max-w-[460px]">Every brand is its own workspace, with its own accounts, limits and people. A person can be Admin in one and Viewer in another.</p>
          </div>
          <div className="en-roles">
            <table>
              <caption className="sr-only">What each role can do in a workspace</caption>
              <thead>
                <tr><th scope="col"><span className="sr-only">Action</span></th>{ROLES.map((r) => <th key={r} scope="col">{r}</th>)}</tr>
              </thead>
              <tbody>
                {RIGHTS.map(([what, n]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    {ROLES.map((r, i) => (
                      <td key={r}>{i < n ? <Check aria-label="Yes" role="img" /> : <Minus aria-label="No" role="img" />}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="en-security" id="security">
        <Heading id="en-security" className="max-w-[820px]" lead="Answers for your security team," rest="in plain words." />
        <ul className="en-security">
          {SECURITY.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link to={s.to}>{s.link}<ArrowRight aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="en-rollout">
        <Heading id="en-rollout" className="max-w-[820px]" lead="Start with one brand." rest="Add the rest when it works." />
        <ol className="ig-steps en-rollout">
          {ROLLOUT.map((s, i) => (
            <li key={s.title}><span className="lx-mono">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" aria-labelledby="en-plan">
        <div className="ig-split">
          <div className="min-w-0">
            <Heading id="en-plan" lead="In the" rest="Enterprise plan." />
            <p className="lx-lead mt-5 max-w-[440px]">Everything in Scale, sized for your brands. Custom price, billed annually.</p>
            <Button to="/pricing" variant="secondary" className="mt-7">Compare plans</Button>
          </div>
          <ul className="en-plan">{INCLUDED.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
        </div>
      </Section>

      <FaqSection items={ENTERPRISE_FAQ} />

      <section aria-labelledby="en-cta" className="pb-24 pt-16 md:pb-36 md:pt-24">
        <Container>
          <div className="en-hero">
            <Heading id="en-cta" display lead="See it" rest="on your own brands." />
            <DemoForm location="enterprise_cta" />
          </div>
        </Container>
      </section>
    </div>
  );
}
