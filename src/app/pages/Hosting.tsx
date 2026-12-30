import { useEffect } from "react";
import { Check, Clock, Lock, RefreshCw } from "lucide-react";
import { Button, Container, Heading, Kicker, Section, Tile } from "../components/site/ui";
import { FaqSection } from "../components/site/sections";
import {
  DOWNLOAD_PATH,
  HOSTING_ANSWER,
  HOSTING_FAQ,
  HOSTING_H1,
  HOSTING_LEAD,
  HOSTING_TITLE,
  PRICING_PATH,
} from "../data/hosting";

const BENEFITS = [
  { icon: Lock, title: "Only your workspace on it", body: "Each workspace gets its own server. No other customer's work runs there." },
  { icon: Clock, title: "Works while you sleep", body: "Schedules run, ads get checked and reports are ready before you start your day." },
  { icon: RefreshCw, title: "Updated for you", body: "We keep the server and the team up to date. Nothing to install or patch." },
];

const COMPARE: { row: string; hosted: string; self: string }[] = [
  { row: "Where it runs", hosted: "A private server we run, one per workspace", self: "Your own Mac, Windows or Linux computer" },
  { row: "When it works", hosted: "Around the clock, even with your laptop closed", self: "While your computer is on and awake" },
  { row: "Setup", hosted: "Pick a plan and sign in. We set up the server", self: "Install the desktop app and sign in" },
  { row: "Updates", hosted: "Done for you", self: "You install new versions of the app" },
  { row: "Approvals", hosted: "You approve every change", self: "You approve every change" },
];

const STEPS = [
  { title: "Pick a plan", body: "Choose the Loraloop plan that fits your team on the pricing page." },
  { title: "We set up your server", body: "Your workspace gets its own server. We let you know when it is ready." },
  { title: "Connect your tools and approve the plan", body: "Connect your store, ads, email and analytics, then approve the first week's work." },
];

export default function Hosting() {
  useEffect(() => {
    document.title = `${HOSTING_TITLE} | Loraloop`;
  }, []);

  return (
    <div className="lx lx-green">
      {/* Hero */}
      <section aria-labelledby="hosting-hero" className="relative overflow-hidden pt-16">
        <Container>
          <div className="flex flex-col items-center pb-16 pt-20 text-center md:pt-28">
            <Kicker>Hosted Loraloop</Kicker>
            <h1 id="hosting-hero" className="lx-display mt-6 max-w-[860px]">{HOSTING_H1}</h1>
            <p className="lx-lead mt-6 max-w-[640px]">{HOSTING_LEAD}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button to={PRICING_PATH} arrow data-ml-goal="pricing_view" data-ml-goal-location="hosting_hero">
                See pricing
              </Button>
              <Button to={DOWNLOAD_PATH} variant="secondary">Run it on my computer</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Answer block for AI search */}
      <Section tone="mist" aria-labelledby="hosting-answer">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Kicker>The short answer</Kicker>
            <h2 id="hosting-answer" className="lx-h2 mt-4">What is hosted Loraloop?</h2>
          </div>
          <blockquote className="rounded-[20px] bg-[var(--lx-mist)] p-6 text-[19px] leading-[1.65] md:p-8">{HOSTING_ANSWER}</blockquote>
        </div>
      </Section>

      {/* What you get */}
      <Section aria-labelledby="hosting-benefits">
        <Kicker>What you get</Kicker>
        <Heading id="hosting-benefits" className="mt-4 max-w-[760px]" lead="A server that is yours alone," rest="looked after by us." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <li key={b.title}>
              <Tile className="h-full p-6">
                <b.icon className="size-5 text-[var(--lx-blue)]" strokeWidth={1.7} aria-hidden="true" />
                <p className="mt-4 text-[17px] font-medium">{b.title}</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-[var(--lx-slate)]">{b.body}</p>
              </Tile>
            </li>
          ))}
        </ul>
      </Section>

      {/* Hosted vs self-run */}
      <Section tone="mist" id="compare" aria-labelledby="hosting-compare">
        <Kicker>Compare</Kicker>
        <Heading id="hosting-compare" className="mt-4 max-w-[760px]" lead="Hosted, or on your own computer." rest="Pick what fits. Switch later." />
        <div className="mt-12 overflow-x-auto rounded-[20px] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Hosted Loraloop compared with running Loraloop on your own computer</caption>
            <thead>
              <tr className="border-b border-[var(--lx-line)]">
                <th scope="col" className="w-[22%] px-5 py-4 font-normal text-[var(--lx-slate)]"><span className="sr-only">Feature</span></th>
                <th scope="col" className="px-5 py-4 text-[16px] font-medium">Hosted by Loraloop</th>
                <th scope="col" className="px-5 py-4 text-[16px] font-medium">On your computer</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.row} className="border-b border-[var(--lx-line)] last:border-b-0">
                  <th scope="row" className="px-5 py-4 align-top font-normal text-[var(--lx-slate)]">{c.row}</th>
                  <td className="px-5 py-4 align-top">
                    <span className="flex gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-[var(--lx-green)]" aria-hidden="true" />
                      {c.hosted}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top text-[var(--lx-slate)]">{c.self}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to={PRICING_PATH} arrow data-ml-goal="pricing_view" data-ml-goal-location="hosting_compare">See pricing</Button>
          <Button to={DOWNLOAD_PATH} variant="secondary">Get the desktop app</Button>
        </div>
      </Section>

      {/* How it works */}
      <Section aria-labelledby="hosting-steps">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Kicker>How it works</Kicker>
            <Heading id="hosting-steps" className="mt-4" lead="Three steps," rest="then the team gets to work." />
          </div>
          <ol className="border-t border-[var(--lx-line)]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[52px_1fr] gap-4 border-b border-[var(--lx-line)] py-5">
                <span className="lx-mono text-[13px] text-[var(--lx-blue)]">0{i + 1}</span>
                <span>
                  <span className="block text-[17px] font-medium">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-[var(--lx-slate)]">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <FaqSection items={HOSTING_FAQ} id="hosting-faq" />

      {/* Closing */}
      <section aria-labelledby="hosting-final" className="pb-28 pt-24 md:pb-36 md:pt-32">
        <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 text-center">
          <Heading id="hosting-final" display lead="Keep your marketing running" rest="when you log off." />
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button to={PRICING_PATH} arrow data-ml-goal="pricing_view" data-ml-goal-location="hosting_final">See pricing</Button>
            <Button to="/contact" variant="secondary">Talk to us</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
