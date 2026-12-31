import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Minus, Plus } from "lucide-react";
import { dollars, PARTNER, PARTNER_EMAIL, PARTNER_JOIN_URL, PARTNER_PAGE as page, PARTNER_PLANS } from "../data/partnerProgram";
import { FaqSection } from "../components/site/sections";
import { Button, Heading, Mascot, Section } from "../components/site/ui";

const CARD = "rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)]";
const STEP = "grid size-11 place-items-center rounded-full border border-[var(--lx-line)] bg-white transition-colors hover:border-[#cfcec8] disabled:opacity-40";
const TEXT_LINK = "inline-flex min-h-11 items-center text-[16px] text-[var(--lx-slate)] underline decoration-[var(--lx-line)] underline-offset-4 hover:text-[var(--lx-ink)]";
const MOST = 99;

const Join = ({ location }: { location: string }) => (
  <Button href={PARTNER_JOIN_URL} arrow data-ml-goal="partner_join" data-ml-goal-location={location}>Become a partner</Button>
);

function Earnings() {
  const [customers, setCustomers] = useState([3, 2, 1]);
  const monthly = PARTNER_PLANS.reduce((sum, plan, i) => sum + plan.monthly * customers[i]!, 0);
  const change = (index: number, by: number) =>
    setCustomers((all) => all.map((n, i) => (i === index ? Math.min(MOST, Math.max(0, n + by)) : n)));
  return (
    <div className={`${CARD} mx-auto mt-14 grid max-w-[920px] gap-2 p-3 text-left sm:p-5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]`}>
      <div>
        <p className="px-3 pb-4 pt-2 text-[18px] font-semibold tracking-[-0.02em]">What could you earn?</p>
        <ul className="grid gap-2">
          {PARTNER_PLANS.map((plan, i) => (
            <li key={plan.id} className="flex items-center justify-between gap-3 rounded-[16px] bg-white p-4">
              <span className="min-w-0">
                <span className="block text-[16px] font-medium">{plan.name}</span>
                <span className="block text-[14.5px] text-[var(--lx-slate)]">You earn {dollars(plan.monthly)} a month</span>
              </span>
              <span role="group" aria-label={`Customers on ${plan.name}`} className="flex shrink-0 items-center gap-1">
                <button type="button" className={STEP} aria-label="One less" disabled={customers[i] === 0} onClick={() => change(i, -1)}><Minus className="size-4" aria-hidden="true" /></button>
                <span className="w-9 text-center text-[18px] font-semibold tabular-nums">{customers[i]}</span>
                <button type="button" className={STEP} aria-label="One more" disabled={customers[i] === MOST} onClick={() => change(i, 1)}><Plus className="size-4" aria-hidden="true" /></button>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite" className="flex flex-col justify-center rounded-[16px] bg-white p-6 md:p-8">
        <p className="text-[15px] text-[var(--lx-slate)]">Over {PARTNER.months} months</p>
        <p className="mt-2 text-[44px] font-semibold leading-none tracking-[-0.045em] tabular-nums md:text-[52px]">{dollars(monthly * PARTNER.months)}</p>
        <p className="mt-4 text-[17px] font-medium tabular-nums">{dollars(monthly)} a month</p>
        <p className="mt-6 text-[14.5px] leading-[1.55] text-[var(--lx-slate)]">An example at monthly prices, if every customer stays for {PARTNER.months} months. It is not a promise.</p>
      </div>
    </div>
  );
}

export default function Partners() {
  useEffect(() => {
    document.title = `${page.title} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <Section aria-labelledby="partners-title">
        <div className="mx-auto max-w-[940px] text-center">
          <img src="/mascots/lora.webp" alt="Lora, the AI marketing lead" width={360} height={360} className="mx-auto mb-5 size-28 object-contain max-md:mt-8" />
          <Heading as="h1" id="partners-title" display lead={page.h1Lead} rest={page.h1Rest} />
          <p className="lx-lead mx-auto mt-6 max-w-[640px]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Join location="partners_hero" />
            <Button to="/interactive-demo" variant="secondary">Try the demo</Button>
          </div>
        </div>
        <Earnings />
      </Section>

      <Section aria-labelledby="partners-what">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
          <div><Heading id="partners-what" lead={page.definition.q} /></div>
          <p className="text-[19px] leading-[1.65] text-[var(--lx-slate)] md:text-[21px]">{page.definition.a}</p>
        </div>
      </Section>

      <Section aria-labelledby="partners-who">
        <Heading id="partners-who" lead="For people" rest="others ask for advice." />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {page.who.map((who) => (
            <li key={who.title} className={`${CARD} flex items-start gap-5 p-6 md:p-8`}>
              <img src={who.img} alt="" width={360} height={360} loading="lazy" className="size-16 shrink-0 object-contain md:size-20" />
              <span className="min-w-0">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{who.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[var(--lx-slate)]">{who.body}</p>
                <Link to={who.to} className={`${TEXT_LINK} mt-1`}>{who.link}</Link>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="partners-how">
        <Heading id="partners-how" lead="From your link" rest="to cash or credits." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {page.steps.map((step, i) => (
            <li key={step.title} className={`${CARD} p-6 md:p-8`}>
              <span aria-hidden="true" className="lx-mono text-[14px] text-[var(--lx-mute)]">{i + 1}</span>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[var(--lx-slate)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="partners-rules">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
          <div>
            <Heading id="partners-rules" lead="Four rules," rest="that’s it." />
            <Link to="/partner-terms" className={`${TEXT_LINK} mt-4`}>Read the partner terms</Link>
          </div>
          <ul className="border-b border-[var(--lx-line)]">
            {page.rules.map((rule) => <li key={rule} className="border-t border-[var(--lx-line)] py-5 text-[18px] font-medium tracking-[-0.015em]">{rule}</li>)}
          </ul>
        </div>
      </Section>

      <FaqSection items={page.faq} />

      <section aria-labelledby="partners-close" className="lx-close pb-28 pt-24 md:pb-36 md:pt-32">
        <Mascot name="lora" />
        <Mascot name="remy" />
        <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 text-center">
          <Heading id="partners-close" display lead={page.closing.lead} rest={page.closing.rest} />
          <div className="mt-9"><Join location="partners_closing" /></div>
          <p className="mt-6 text-[15.5px] text-[var(--lx-slate)]">Or write to {PARTNER_EMAIL}</p>
        </div>
      </section>
    </div>
  );
}
