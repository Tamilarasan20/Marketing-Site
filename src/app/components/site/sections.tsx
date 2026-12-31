import { useState } from "react";
import { Link } from "react-router";
import { Check, Plus } from "lucide-react";
import { Button, Heading, Kicker, Section, SIGNUP_URL, Tile, Mascot } from "./ui";
import { ApprovalView } from "./views";
import { HOME_GUARDRAILS } from "../../data/homeContent";
import { GUIDES, type Guide } from "../../data/guides";
import { cn } from "../ui/utils";
/** General signup stays plan-neutral. Only the pricing screen initiates checkout. */
export function SignupActions({ location, pricing = "/pricing" }: { location: string; pricing?: string }) {
  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location={location}>Get started</Button>
      <Button to={pricing} variant="secondary" data-ml-goal="pricing_click" data-ml-goal-location={location}>See pricing</Button>
    </div>
  );
}

/** Integrations: a slow marquee of tool names plus the count. */
export function StackMarquee({ items, label = "Works with the tools you already run, plus 4,000+ more" }: { items: string[]; label?: string }) {
  const loop = [...items, ...items];
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-[14px] text-[var(--lx-mute)]">{label}</p>
      <div className="lx-marquee w-full overflow-hidden">
        <ul className="lx-marquee__track flex gap-12">
          {loop.map((name, i) => (
            <li key={`${name}-${i}`} aria-hidden={i >= items.length ? true : undefined} className="shrink-0 whitespace-nowrap text-[19px] font-medium tracking-[-0.02em] text-[#7b879a]">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Guardrails: checklist beside the approvals view. */
export function ControlsSection({ id = "guardrails" }: { id?: string }) {
  return (
    <Section tone="mist" id={id} aria-labelledby={`${id}-heading`}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <Kicker>Guardrails</Kicker>
          <Heading id={`${id}-heading`} className="mt-4" lead="Autonomy you choose." rest="Oversight built into every change." />
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {HOME_GUARDRAILS.map((g) => (
              <li key={g.title} className="flex gap-3 border-t border-[var(--lx-line)] py-4">
                <Check className="mt-1 size-4 shrink-0 text-[var(--lx-blue)]" strokeWidth={2.4} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium">{g.title}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-[1.55] text-[var(--lx-slate)]">{g.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0" aria-hidden="true">
          <div className="rounded-[20px] bg-[var(--lx-mist)] p-6 md:p-10">
            <ApprovalView />
          </div>
        </div>
      </div>
    </Section>
  );
}

/** The short answer to "What is …?", for people and for AI tools that quote it. */
export function DefinitionSection({ q, a, id }: { q: string; a: string; id: string }) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
        <Heading id={id} lead={q} />
        <p className="text-[19px] leading-[1.65] text-[var(--lx-slate)] md:text-[21px]">{a}</p>
      </div>
    </Section>
  );
}

/**
 * A table on wide screens. On phones each row becomes a card, so nothing scrolls sideways.
 * Without `first` the table compares options, and the first column of cells (Loraloop) stands out.
 */
export function TableSection({ id, lead, rest, first, columns, rows, source }: Omit<Guide, "first"> & { id: string; first?: string }) {
  return (
    <Section aria-labelledby={id}>
      <Heading id={id} lead={lead} rest={rest} />
      <div className="mt-12 rounded-[24px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-3 sm:px-8 sm:py-3">
        <table className="w-full text-left text-[15.5px] leading-[1.55] max-sm:block">
          <thead className="max-sm:sr-only">
            <tr>
              <th scope="col" className={cn("py-5", first ? "w-[32%] font-semibold" : "w-[24%] font-normal")}>{first ?? <span className="sr-only">What you compare</span>}</th>
              {columns.map((column) => <th key={column} scope="col" className="py-5 pl-6 font-semibold">{column}</th>)}
            </tr>
          </thead>
          <tbody className="max-sm:grid max-sm:gap-2">
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-[var(--lx-line)] max-sm:block max-sm:rounded-[16px] max-sm:border-0 max-sm:bg-white max-sm:p-4">
                <th scope="row" className="py-5 align-top font-medium max-sm:block max-sm:pb-2 max-sm:pt-0">{row.label}</th>
                {row.cells.map((cell, i) => (
                  <td key={columns[i]} className={cn("py-5 pl-6 align-top max-sm:py-1 max-sm:pl-0", first ? "max-sm:block" : "max-sm:flex max-sm:justify-between max-sm:gap-6", !first && (i ? "text-[var(--lx-slate)]" : "font-medium"))}>
                    <span aria-hidden="true" className={cn("shrink-0 font-normal text-[var(--lx-slate)] sm:hidden", first && "block text-[13.5px]")}>{columns[i]}</span>
                    <span className={first ? undefined : "max-sm:text-right"}>{cell}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source && (
        <p className="mt-5 text-[14.5px] leading-[1.6] text-[var(--lx-slate)]">
          <span>{source.text}</span>{" "}
          <a href={source.href} target="_blank" rel="noopener" className="underline decoration-[var(--lx-line)] underline-offset-4 hover:text-[var(--lx-ink)]">{source.label}</a>
        </p>
      )}
    </Section>
  );
}

/** The practical table of a job page or team page (data/guides.ts). */
export function GuideSection({ path }: { path: string }) {
  return <TableSection id="page-guide" {...GUIDES[path]} />;
}

export function ReadNext({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul aria-label="Read next" className="mt-10 flex flex-wrap gap-x-8 gap-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link to={link.href} className="inline-flex min-h-11 items-center text-[16px] text-[var(--lx-slate)] underline decoration-[var(--lx-line)] underline-offset-4 hover:text-[var(--lx-ink)]">{link.label}</Link>
        </li>
      ))}
    </ul>
  );
}

/** Question-form FAQ, open by default on the first item. */
export function FaqSection({ items, id = "faq" }: { items: { q: string; a: string }[]; id?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <Section id={id} aria-labelledby={`${id}-heading`}>
      <div className="mx-auto grid max-w-[780px] gap-10">
        <div className="text-center">
          <Kicker>FAQ</Kicker>
          <Heading id={`${id}-heading`} className="mt-4" lead="Questions," rest="answered." />
        </div>
        <ul className="min-w-0 border-b border-[var(--lx-line)]">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-t border-[var(--lx-line)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium tracking-[-0.01em]"
                  >
                    {f.q}
                    <Plus className={cn("size-4 shrink-0 text-[var(--lx-slate)] transition-transform", isOpen && "rotate-45")} aria-hidden="true" />
                  </button>
                </h3>
                <div hidden={!isOpen} className="pb-6 pr-8 text-[15.5px] leading-[1.65] text-[var(--lx-slate)]">
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/** Closing call to action: centred question, two buttons, the three start steps. */
export function CtaBand({ lead, rest, location }: { lead: string; rest: string; location: string }) {
  return (
    <section aria-labelledby={`cta-${location}`} className="lx-close pb-28 pt-24 md:pb-36 md:pt-32">
      <Mascot name="lora" />
      <Mascot name="sam" />
      <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 text-center">
        <Heading id={`cta-${location}`} display lead={lead} rest={rest} />
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={SIGNUP_URL} arrow data-ml-goal="signup_click" data-ml-goal-location={location}>
            Get started
          </Button>
          <Button to="/pricing" variant="secondary">
            See pricing
          </Button>
        </div>
        <ol className="mt-12 grid w-full gap-3 text-left sm:grid-cols-3">
          {["Add your website. Lora builds your brand profile.", "Connect your store, ads, email and analytics.", "Approve the first week's plan and drafts."].map((t, i) => (
            <li key={t}>
              <Tile className="h-full p-5">
                <span className="lx-mono text-[12px] text-[var(--lx-mute)]">0{i + 1}</span>
                <p className="mt-2 text-[14.5px] leading-[1.55]">{t}</p>
              </Tile>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
