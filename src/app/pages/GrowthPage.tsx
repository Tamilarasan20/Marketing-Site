import { useEffect } from "react";
import { AEO_EXAMPLE, AEO_PAGE, ORGANIC_EXAMPLE, ORGANIC_PAGE, type GrowthPage as Page, type ResultBoard } from "../data/growthPages";
import { ADS_PAGE, EMAIL_PAGE, SEO_PAGE } from "../data/jobPages";
import { CtaBand, DefinitionSection, FaqSection, GuideSection, ReadNext, TableSection } from "../components/site/sections";
import { Button, Heading, Section, SIGNUP_URL } from "../components/site/ui";
import { translate } from "../../i18n/site/text";

const CARD = "rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)]";
const GREEN = "#3fb56f";
const AMBER = "#f0a63a";

/** Logos are drawn for a light tile, and some are black, so the tile stays light in both themes. */
function Logo({ src, name = "" }: { src: string; name?: string }) {
  return (
    <span style={{ background: "#f2f2f2" }} className="grid size-8 shrink-0 place-items-center rounded-[9px]">
      <img src={src} alt={name} width={20} height={20} className="size-5 object-contain" />
    </span>
  );
}

function BoardTitle({ children }: { children: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-3 pb-4 pt-2">
      <p className="text-[18px] font-semibold tracking-[-0.02em]">{children}</p>
      <p className="lx-mono whitespace-nowrap text-[13px] text-[var(--lx-mute)]">Example data</p>
    </div>
  );
}

function AnswerBoard() {
  const { ais, of, questions } = AEO_EXAMPLE;
  return (
    <div className={`${CARD} mx-auto mt-14 max-w-[920px] p-3 text-left sm:p-5`}>
      <BoardTitle>Answers that name your brand</BoardTitle>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {ais.map((ai) => (
          <li key={ai.name} className="rounded-[16px] bg-white p-4 max-sm:last:col-span-2">
            <span className="flex items-center gap-2.5 text-[15px] font-medium"><Logo src={ai.logo} />{ai.name}</span>
            <span className="mt-4 block text-[26px] font-semibold leading-none tracking-[-0.03em]">{ai.named} <span className="text-[15px] font-normal tracking-normal text-[var(--lx-slate)]">of {of}</span></span>
            <span aria-hidden="true" className="mt-3 block h-1.5 overflow-hidden rounded-full bg-[var(--lx-line)]">
              <span className="block h-full rounded-full" style={{ width: `${(ai.named / of) * 100}%`, background: ai.named * 2 > of ? GREEN : AMBER }} />
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-2 grid gap-2">
        {questions.map((item) => (
          <li key={item.q} className="flex items-start gap-3.5 rounded-[16px] bg-white p-4">
            <span aria-hidden="true" style={{ background: item.named ? GREEN : AMBER }} className="mt-[7px] size-2.5 shrink-0 rounded-full" />
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-medium">{item.q}</span>
              <span className="block text-[14.5px] text-[var(--lx-slate)]">{item.note}</span>
            </span>
            <span className="shrink-0 text-[14px] font-medium max-sm:hidden">{item.named ? "Names you" : "Does not name you"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SpreadBoard() {
  return (
    <div className={`${CARD} mx-auto mt-14 max-w-[860px] p-3 text-left sm:p-5`}>
      <BoardTitle>{ORGANIC_EXAMPLE.idea}</BoardTitle>
      <ul className="grid gap-2">
        {ORGANIC_EXAMPLE.pieces.map((piece) => (
          <li key={piece.who} className="flex items-center gap-4 rounded-[16px] bg-white p-4">
            <img src={piece.img} alt="" width={44} height={44} className="size-12 shrink-0 object-contain" />
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] text-[var(--lx-slate)]">{piece.who}</span>
              <span className="block text-[16px] font-medium leading-[1.4]">{piece.what}</span>
            </span>
            <span className="flex shrink-0 gap-1.5">{piece.logos.map((logo) => <Logo key={logo} src={logo} />)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Findings({ board }: { board: ResultBoard }) {
  return (
    <div className={`${CARD} mx-auto mt-14 max-w-[920px] p-3 text-left sm:p-5`}>
      <BoardTitle>{board.title}</BoardTitle>
      <dl className="grid grid-cols-3 gap-2">
        {board.figures.map((figure) => (
          <div key={figure.name} className="flex flex-col-reverse justify-end gap-2 rounded-[16px] bg-white p-3.5 sm:p-4">
            <dt className="text-[13.5px] leading-[1.35] text-[var(--lx-slate)] sm:text-[14.5px]">{figure.name}</dt>
            <dd className="text-[24px] font-semibold leading-none tracking-[-0.03em] sm:text-[28px]">{figure.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-2 grid gap-2">
        {board.rows.map((row) => (
          <li key={row.what} className="flex items-start gap-3.5 rounded-[16px] bg-white p-4 sm:items-center">
            {row.logo && <Logo src={row.logo} />}
            {row.when && <span className="w-[74px] shrink-0 pt-0.5 text-[14.5px] font-medium text-[var(--lx-slate)]">{row.when}</span>}
            <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-6">
              <span className="block min-w-0 flex-1">
                <span className="block text-[16px] font-medium">{row.what}</span>
                <span className="block text-[14.5px] text-[var(--lx-slate)]">{row.note}</span>
              </span>
              <span className="mt-2 flex shrink-0 items-center gap-2 text-[14px] font-medium sm:mt-0">
                <span aria-hidden="true" style={{ background: row.done ? GREEN : AMBER }} className="size-2.5 rounded-full" />
                <span>{row.status}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GrowthPage({ page }: { page: Page }) {
  useEffect(() => {
    document.title = `${translate(page.title)} | Loraloop`;
  }, [page]);
  return (
    <div className="lx lx-green">
      <Section aria-labelledby="growth-title">
        <div className="mx-auto max-w-[940px] text-center">
          <img src={page.who.img} alt={page.who.alt} width={360} height={360} className="mx-auto mb-5 size-28 object-contain max-sm:mt-10" />
          <Heading as="h1" id="growth-title" display lead={page.h1Lead} rest={page.h1Rest} />
          <p className="lx-lead mx-auto mt-6 max-w-[640px]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location={`${page.location}_hero`}>Get started</Button>
            <Button to="/interactive-demo" variant="secondary">Try the demo</Button>
          </div>
        </div>
        {page.board ? <Findings board={page.board} /> : page === AEO_PAGE ? <AnswerBoard /> : <SpreadBoard />}
        {page.tools && (
          <ul aria-label="Works with" className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
            {page.tools.map((tool) => (
              <li key={tool.name} className="flex items-center gap-2.5 text-[15px] font-medium"><Logo src={tool.logo} />{tool.name}</li>
            ))}
          </ul>
        )}
      </Section>

      <DefinitionSection id="growth-what" {...page.definition} />
      <GuideSection path={page.path} />

      <Section aria-labelledby="growth-how">
        <Heading id="growth-how" lead={page.stepsLead} rest={page.stepsRest} />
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

      <Section aria-labelledby="growth-ask">
        <Heading id="growth-ask" lead="Just ask" rest="in your own words." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {page.asks.map((ask) => (
            <li key={ask} className={`${CARD} p-6 text-[19px] font-medium leading-[1.35] tracking-[-0.02em]`}>{ask}</li>
          ))}
        </ul>
        <ReadNext links={page.links} />
      </Section>

      {page.compare && <TableSection id="growth-compare" {...page.compare} />}

      <FaqSection items={page.faq} />
      <CtaBand lead={page.closing.lead} rest={page.closing.rest} location={`${page.location}_closing`} />
    </div>
  );
}

export const Aeo = () => <GrowthPage page={AEO_PAGE} />;
export const OrganicMarketing = () => <GrowthPage page={ORGANIC_PAGE} />;
export const Ads = () => <GrowthPage page={ADS_PAGE} />;
export const Seo = () => <GrowthPage page={SEO_PAGE} />;
export const Email = () => <GrowthPage page={EMAIL_PAGE} />;
