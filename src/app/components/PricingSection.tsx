import { Fragment, useState, type ReactNode } from "react";
import { Check, Minus, Store, UserRoundPlus } from "lucide-react";
import BookDemoModal from "./BookDemoModal";
import { FaqSection } from "./site/sections";
import { Button, Container, Heading, Kicker, SIGNUP_URL } from "./site/ui";
import { cn } from "./ui/utils";
import {
  ADDON, COMPARE, ENTERPRISE_FEATURES, FULL_TEAM, PLANS, PRICING_FAQ, SEAT_ADDON, checkoutLink,
  type BillingPeriod, type CompareCell, type Plan,
} from "../data/pricingPlans";

// The pixel font (.mi-px)
import "../../styles/market.css";

const fmtNum = (n: number) => n.toLocaleString("en-US");
const formatUsd = (n: number) => `$${n % 1 !== 0 ? n.toFixed(2) : fmtNum(n)}`;
/** What a month costs; annual shows its monthly equivalent. */
const perMonth = (prices: { monthly: number; annual: number }, period: BillingPeriod) =>
  formatUsd(period === "annual" ? prices.annual / 12 : prices.monthly);

const BILLING_OPTS: { id: BillingPeriod; label: string; badge?: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "annual", label: "Annual", badge: "Save 25%" },
];

// A grey card with a raised panel on top: the panel holds the price and the button, the card what you get.
const CARD = "rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-1.5";
const PANEL = "rounded-[18px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:bg-[#202020]";
// Pro sits on the hills of the home page's closing scene, darkened so the text stays readable.
const PRO_PANEL = {
  backgroundImage: "linear-gradient(180deg, rgba(12,16,24,.6), rgba(12,16,24,.8) 62%), url(/home-2/hills-small.webp)",
  backgroundSize: "auto, 250% auto",
  backgroundPosition: "0 0, 50% 8%",
};
const PRO_COLUMN = "bg-[#f1f1f1] dark:bg-[#202020]";
const BUTTON = "inline-flex min-h-12 items-center justify-center rounded-[12px] px-5 text-[15px] font-medium transition-colors";
const INK_BUTTON = "bg-[#111] text-white hover:bg-[#333] dark:bg-[#333] dark:hover:bg-[#404040]";
const WHITE_BUTTON = "bg-white text-black hover:bg-[#e8e8e8]";

/** The green tick of the home page. */
const Tick = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("grid size-[18px] shrink-0 place-items-center rounded-full bg-[#14a148] text-white", className)}>
    <Check className="size-3" strokeWidth={3} />
  </span>
);

function Features({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-[#454545] dark:text-[#c2c2c2]">
          <Tick className="mt-0.5" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Faces({ faces, rim }: { faces: string[]; rim: string }) {
  return (
    <span aria-hidden="true" className="flex shrink-0 -space-x-1.5">
      {faces.map((face) => <img key={face} src={`/agents/${face}.webp`} alt="" width={32} height={32} className={cn("size-8 rounded-full ring-2", rim)} />)}
    </span>
  );
}

function PlanCard({ plan, period }: { plan: Plan; period: BillingPeriod }) {
  // The website sells each plan's first credit amount; bigger ones are picked in the app.
  const { credits, prices } = plan.tiers[0]!;
  const pro = !!plan.highlighted;
  const soft = pro ? "text-white/80" : "text-[var(--lx-slate)]";
  return (
    <article id={plan.name.toLowerCase()} className={cn(CARD, "flex scroll-mt-24 flex-col", pro && "border-[#9a9a9a] dark:border-[#7a7a7a]")}>
      <div style={pro ? PRO_PANEL : undefined} className={cn(PANEL, "p-5 sm:p-6", pro && "text-white")}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[22px] font-medium leading-7 tracking-[-0.02em]">{plan.name}</h2>
          <span className={cn("whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] leading-4", pro ? "border-white/50" : "border-[var(--lx-line)] text-[var(--lx-slate)] dark:border-[#3d3d3d]")}>
            {pro ? "SEO, AEO and email" : plan.badge}
          </span>
        </div>
        <p className={cn("mt-2 text-[15px] leading-[22px] lg:min-h-11", soft)}>{plan.description}</p>
        <p className="mt-4 flex items-center gap-2.5 text-[14px] leading-5">
          <Faces faces={plan.team.faces} rim={pro ? "ring-[#2a3240] dark:ring-[#2a3240]" : "ring-white dark:ring-[#202020]"} />
          {plan.team.label}
        </p>
        <p className="mt-4 flex items-baseline gap-1.5">
          {period === "annual" && <s className={cn("text-[15px]", soft)}>{formatUsd(prices.monthly)}</s>}
          <span className="text-[26px] font-medium leading-8 tracking-[-0.02em] tabular-nums">{perMonth(prices, period)}</span>
          <span className={cn("text-[14px]", soft)}>/mo</span>
        </p>
        <p className={cn("mt-1 text-[14px] leading-5", soft)}>{plan.meta}</p>
        {period === "annual" && <p className={cn("text-[14px] leading-5", soft)}>Billed {formatUsd(prices.annual)} yearly</p>}
        {/* The chosen plan and period go through sign-in to checkout */}
        <a data-ml-goal="choose_plan" data-ml-goal-plan={plan.id} data-ml-goal-period={period} href={checkoutLink(plan, period)}
          className={cn(BUTTON, "mt-5 w-full", pro ? WHITE_BUTTON : INK_BUTTON)}>
          Choose {plan.name}
        </a>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-6 sm:px-6">
        <h3 className="text-[14px] leading-5 text-[var(--lx-slate)]">{plan.featuresIntro}</h3>
        {plan.groups.map(({ title, features, logos, more, note }) => (
          <section key={title} className="mt-7 first-of-type:mt-4">
            <div className="mb-3 flex min-h-6 flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h4 className="text-[17px] font-semibold leading-6 tracking-[-0.01em]">{title}</h4>
              {logos && (
                <span aria-hidden="true" className="flex gap-1.5">
                  {logos.map((logo) => (
                    <span key={logo} className="grid size-6 place-items-center rounded-[7px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                      <img src={`/home-2/logos/${logo}`} alt="" width={16} height={16} loading="lazy" className="size-4 object-contain" />
                    </span>
                  ))}
                  {more && <span translate="no" className="grid h-6 place-items-center rounded-[7px] bg-[#ececec] px-1.5 text-[12px] font-medium leading-none tabular-nums dark:bg-[#333333]">+{more}</span>}
                </span>
              )}
            </div>
            <Features items={features} className="gap-2.5" />
            {note && <p className="mt-3 text-[13px] leading-[18px] text-[var(--lx-slate)]">{note}</p>}
          </section>
        ))}
        <p className="mt-auto pt-7 text-[15px] leading-5"><b className="font-medium">{fmtNum(credits)}</b> <span className="text-[var(--lx-slate)]">AI credits a month</span></p>
      </div>
    </article>
  );
}

function AddOns({ period }: { period: BillingPeriod }) {
  const tiles = [
    { name: "Extra seat", plans: "Pro and Scale", Icon: UserRoundPlus },
    { name: "Extra brand", plans: "Starter and Pro", Icon: Store },
  ];
  return (
    <div className="mt-4 flex flex-col justify-between gap-5 rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-5 sm:p-6 md:flex-row md:items-center">
      <div>
        <h2 className="text-[18px] font-medium leading-6 tracking-[-0.015em]">Need more seats or brands?</h2>
        <p className="mt-1 text-[15px] leading-[22px] text-[var(--lx-slate)]">Each one adds 200 AI credits a month.</p>
      </div>
      <dl className="grid grid-cols-2 gap-2">
        {tiles.map((tile) => (
          <div key={tile.name} className="rounded-[14px] bg-white px-4 py-3 text-[14px] leading-5 dark:bg-[#202020] md:min-w-[170px]">
            <dt className="flex items-center justify-between gap-3">{tile.name}<tile.Icon aria-hidden="true" className="size-4 text-[var(--lx-slate)]" strokeWidth={1.75} /></dt>
            <dd><b className="text-[16px] font-medium leading-6 tabular-nums">{perMonth(SEAT_ADDON.prices, period)}</b> <span className="text-[var(--lx-slate)]">/mo</span></dd>
            <dd className="text-[13px] text-[var(--lx-slate)]">{tile.plans}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function EnterpriseCard({ onDemo }: { onDemo: () => void }) {
  return (
    <article id="enterprise" className={cn(CARD, "mt-4 scroll-mt-24")}>
      <div className={cn(PANEL, "p-5 sm:p-7")}>
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--lx-line)] pb-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-[22px] font-medium leading-7 tracking-[-0.02em]">Enterprise</h2>
              <Faces faces={FULL_TEAM} rim="ring-white dark:ring-[#202020]" />
            </div>
            <p className="mt-1.5 text-[15px] leading-[22px] text-[var(--lx-slate)]">For larger teams with their own tools and approval needs.</p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <p className="text-[15px] leading-[22px]">Custom price, billed annually</p>
            <button type="button" data-ml-goal="book_demo" data-ml-goal-location="pricing_enterprise" onClick={onDemo} className={cn(BUTTON, INK_BUTTON)}>
              Book a demo
            </button>
          </div>
        </div>
        <h3 className="mb-4 mt-6 text-[15px] font-medium leading-5 tracking-[-0.01em]">Everything in Scale, plus</h3>
        <Features items={ENTERPRISE_FEATURES} className="md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8" />
      </div>
    </article>
  );
}

function Cell({ cell, period, pro }: { cell: CompareCell; period: BillingPeriod; pro: boolean }) {
  if (cell === ADDON) return <>{perMonth(SEAT_ADDON.prices, period)}/mo</>;
  if (typeof cell === "string") return <>{cell}</>;
  return cell
    ? <>{pro ? <Tick className="mx-auto" /> : <Check aria-hidden="true" className="mx-auto size-4 text-[var(--lx-slate)]" strokeWidth={2} />}<span className="sr-only">Included</span></>
    : <><Minus aria-hidden="true" className="mx-auto size-4 text-[var(--lx-mute)] opacity-60" /><span className="sr-only">Not included</span></>;
}

/** Every plan, row by row. Phones scroll it sideways; the feature names stay in place. */
function PlanCompare({ period, onDemo }: { period: BillingPeriod; onDemo: () => void }) {
  const line = "border-[var(--lx-line)]";
  const name = `sticky left-0 z-[1] border-b ${line} px-3 text-left sm:px-5 md:static`;
  const cell = `border-b border-l ${line} px-2 text-center`;
  const head = (title: string, price: ReactNode) => (
    <>
      <span className="block font-medium leading-5 sm:text-[16px]">{title}</span>
      <span className="mt-0.5 block text-[13px] leading-5 text-[var(--lx-slate)]">{price}</span>
    </>
  );
  return (
    <section aria-labelledby="compare-heading" className="pt-20 md:pt-28">
      <Heading id="compare-heading" lead="What you get" rest="in each plan." />
      <div className="relative mt-8 overflow-x-auto md:overflow-visible">
        <table className={`w-full min-w-[640px] table-fixed border-separate border-spacing-0 rounded-[18px] border ${line} text-[14px] leading-5`}>
          <thead>
            <tr>
              <th scope="col" className={cn(name, "w-[148px] rounded-tl-[17px] bg-[var(--lx-mist)] py-4 sm:w-[30%] md:sticky md:top-16 md:z-10")}><span className="sr-only">Feature</span></th>
              {PLANS.map((plan) => (
                <th key={plan.id} scope="col" className={cn(cell, "py-4 font-normal md:sticky md:top-16 md:z-10", plan.highlighted ? PRO_COLUMN : "bg-[var(--lx-mist)]")}>
                  {head(plan.name, <>{perMonth(plan.tiers[0]!.prices, period)}/mo</>)}
                </th>
              ))}
              <th scope="col" className={cn(cell, "rounded-tr-[17px] bg-[var(--lx-mist)] py-4 font-normal md:sticky md:top-16 md:z-10")}>{head("Enterprise", "Custom")}</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((section) => (
              <Fragment key={section.title}>
                <tr>
                  <th scope="colgroup" colSpan={5} className={`border-b ${line} bg-[var(--lx-mist)] py-3 text-left font-medium`}>
                    <span className="sticky left-0 inline-block max-w-[min(100%,340px)] px-3 sm:max-w-none sm:px-5">
                      {section.title}
                      {section.note && <span className="mt-0.5 block text-[13px] font-normal leading-[18px] text-[var(--lx-slate)]">{section.note}</span>}
                    </span>
                  </th>
                </tr>
                {section.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className={cn(name, "bg-[var(--lx-ground)] py-3.5 font-normal")}>{row.label}</th>
                    {row.cells.map((c, i) => <td key={i} className={cn(cell, "py-3.5 tabular-nums", i === 1 && PRO_COLUMN)}><Cell cell={c} period={period} pro={i === 1} /></td>)}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="sticky left-0 z-[1] rounded-bl-[17px] bg-[var(--lx-mist)] md:static" />
              {PLANS.map((plan) => (
                <td key={plan.id} className={cn("border-l p-2 sm:p-3", line, plan.highlighted ? PRO_COLUMN : "bg-[var(--lx-mist)]")}>
                  <a data-ml-goal="choose_plan" data-ml-goal-plan={plan.id} data-ml-goal-period={period} data-ml-goal-location="compare_table"
                    href={checkoutLink(plan, period)} className={cn(BUTTON, "w-full min-h-11 px-1 text-[13px] sm:px-2 sm:text-[14px]", plan.highlighted ? "bg-[#111] text-white hover:bg-[#333] dark:bg-[#f2f2f2] dark:text-black dark:hover:bg-[#d9d9d9]" : INK_BUTTON)}>
                    Choose {plan.name}
                  </a>
                </td>
              ))}
              <td className={`rounded-br-[17px] border-l ${line} bg-[var(--lx-mist)] p-2 sm:p-3`}>
                <button type="button" data-ml-goal="book_demo" data-ml-goal-location="compare_table" onClick={onDemo} className={cn(BUTTON, INK_BUTTON, "w-full min-h-11 px-1 text-[13px] sm:px-2 sm:text-[14px]")}>
                  Book a demo
                </button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}

/** How the home page ends (.scene in home-2/index.html). */
function ClosingScene() {
  return (
    <section aria-labelledby="closing-heading" className="relative overflow-hidden border-t border-[var(--lx-line)] bg-[linear-gradient(90deg,#c7dafd,#bed7fe_30%,#b3d1fb)] dark:bg-none">
      <div className="relative z-[1] flex flex-col items-center gap-6 px-6 pt-14 text-center md:pt-24">
        <h2 id="closing-heading" className="lx-display">Your AI can <span className="mi-px">start today</span></h2>
        <Button href={SIGNUP_URL} data-ml-goal="signup_click" data-ml-goal-location="pricing_closing" className="rounded-[12px]">Get started</Button>
      </div>
      <div aria-hidden="true" className="relative mt-2 min-[821px]:-mt-[7.5vw] dark:brightness-[.72]">
        <picture>
          <source media="(max-width:820px)" srcSet="/home-2/hills-small.webp" />
          <img src="/home-2/hills.webp" alt="" width={2000} height={713} loading="lazy" className="block h-auto w-full [mask-image:linear-gradient(transparent,#000_16%)] dark:[mask-image:linear-gradient(transparent_4%,#000_55%)]" />
        </picture>
        <img src="/home-2/mark-3d.webp" alt="" width={417} height={440} loading="lazy" className="absolute bottom-[19.6%] left-[29.4%] h-auto w-[24%] -translate-x-1/2 min-[821px]:left-[49%] min-[821px]:w-[11.5%]" />
      </div>
    </section>
  );
}

/** The /pricing page. */
export default function PricingSection() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = () => setDemoOpen(true);
  return (
    <div className="lx lx-green">
      <Container className="pt-28 md:pt-40">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker>Pricing</Kicker>
            <h1 className="lx-display mt-5 max-w-[720px]">
              Grow your <span className="mi-px">brand</span> <span className="lx-soft">across search, social and ads.</span>
            </h1>
            <p className="lx-lead mt-5 max-w-[600px]">Plan your marketing, create posts and run ads in one place. Add SEO, AI search, email and client management as you grow.</p>
          </div>
          <div role="group" aria-label="Billing period" className="flex w-fit shrink-0 gap-1 rounded-[14px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-1">
            {BILLING_OPTS.map((opt) => {
              const active = period === opt.id;
              return (
                <button key={opt.id} type="button" aria-pressed={active} onClick={() => setPeriod(opt.id)}
                  className={cn("flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-[15px] font-medium transition-colors",
                    active ? "bg-[var(--lx-ink)] text-[var(--lx-ground)]" : "text-[var(--lx-slate)] hover:text-[var(--lx-ink)]")}>
                  {opt.label}
                  {opt.badge && <span className="text-[13px] font-normal opacity-75">{opt.badge}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
          {PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} period={period} />)}
        </div>
        <AddOns period={period} />
        <EnterpriseCard onDemo={openDemo} />
        <p className="mt-5 text-[14px] leading-5 text-[var(--lx-slate)]">Prices in USD. Cancel anytime. You can get more credits in the app.</p>

        <PlanCompare period={period} onDemo={openDemo} />
      </Container>
      <FaqSection items={PRICING_FAQ} />
      <ClosingScene />
      <BookDemoModal open={demoOpen} onOpenChange={setDemoOpen} />
    </div>
  );
}
