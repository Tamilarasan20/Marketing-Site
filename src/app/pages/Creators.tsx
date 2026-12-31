import { useEffect } from "react";
import { CREATOR_ASKS, CREATOR_DEFINITION, CREATOR_FAQ, CREATOR_LINKS, CREATOR_SHORTLIST, CREATOR_STEPS, CREATORS } from "../data/creatorCampaigns";
import { CtaBand, DefinitionSection, FaqSection, GuideSection, ReadNext } from "../components/site/sections";
import { Button, Heading, Section, SIGNUP_URL } from "../components/site/ui";
import { translate } from "../../i18n/site/text";

const CARD = "rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)]";

function Shortlist() {
  return (
    <div className={`${CARD} mx-auto mt-14 max-w-[860px] p-3 text-left sm:p-5`}>
      <div className="flex items-baseline justify-between gap-4 px-3 pb-4 pt-2">
        <p className="text-[18px] font-semibold tracking-[-0.02em]">Creator shortlist</p>
        <p className="lx-mono whitespace-nowrap text-[13px] text-[var(--lx-mute)]">Example data</p>
      </div>
      <ul className="grid gap-2">
        {CREATOR_SHORTLIST.map((c) => (
          <li key={c.name} className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-[16px] bg-white p-4 sm:grid-cols-[44px_minmax(0,1fr)_190px]">
            <span aria-hidden="true" style={{ background: c.tone, color: "#fff" }} className="grid size-11 place-items-center rounded-full text-[16px] font-semibold">{c.name[0]}</span>
            <span className="min-w-0">
              <span className="block text-[16px] font-medium">{c.name}</span>
              <span className="block text-[14.5px] text-[var(--lx-slate)]">{c.note}</span>
              <span className="mt-1 block text-[14.5px] text-[var(--lx-slate)]">{c.why}</span>
            </span>
            <span className="max-sm:col-start-2">
              <span className="block text-[14.5px] font-medium">{c.real}% real followers</span>
              <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[var(--lx-line)]">
                <span className="block h-full rounded-full" style={{ width: `${c.real}%`, background: c.real < 75 ? "#f0a63a" : "#3fb56f" }} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Creators() {
  useEffect(() => {
    document.title = `${translate(CREATORS.title)} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <Section aria-labelledby="creators-title">
        <div className="mx-auto max-w-[940px] text-center">
          <img src="/mascots/remy.webp" alt="Remy, the creator marketing manager" width={360} height={360} className="mx-auto mb-5 size-28 object-contain max-sm:mt-10" />
          <Heading as="h1" id="creators-title" display lead={CREATORS.h1Lead} rest={CREATORS.h1Rest} />
          <p className="lx-lead mx-auto mt-6 max-w-[640px]">{CREATORS.lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location="creators_hero">Get started</Button>
            <Button to="/interactive-demo" variant="secondary">Try the demo</Button>
          </div>
        </div>
        <Shortlist />
      </Section>

      <DefinitionSection id="creators-what" {...CREATOR_DEFINITION} />
      <GuideSection path={CREATORS.path} />

      <Section aria-labelledby="creators-how">
        <Heading id="creators-how" lead="One campaign," rest="from search to results." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {CREATOR_STEPS.map((step) => (
            <li key={step.title} className={`${CARD} flex flex-col p-6 md:p-8`}>
              <h3 className="text-[24px] font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[var(--lx-slate)]">{step.body}</p>
              <dl className="mt-auto pt-8">
                {step.rows.map(([name, value]) => (
                  <div key={name} className="flex justify-between gap-6 border-t border-[var(--lx-line)] py-3 text-[15px]">
                    <dt className="text-[var(--lx-slate)]">{name}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-center text-[14px] text-[var(--lx-mute)]">The numbers are examples.</p>
      </Section>

      <Section aria-labelledby="creators-ask">
        <Heading id="creators-ask" lead="Just ask" rest="in your own words." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {CREATOR_ASKS.map((ask) => (
            <li key={ask} className={`${CARD} p-6 text-[19px] font-medium leading-[1.35] tracking-[-0.02em]`}>{ask}</li>
          ))}
        </ul>
        <ReadNext links={CREATOR_LINKS} />
      </Section>

      <FaqSection items={CREATOR_FAQ} />
      <CtaBand lead="Find your first" rest="three creators." location="creators_closing" />
    </div>
  );
}
