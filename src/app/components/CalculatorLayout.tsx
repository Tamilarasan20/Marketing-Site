import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router';
import { getBlogSummary } from '../data/blogList';
import { calculators, getCalculator } from '../data/calculatorsData';
import { ToolFinish, ToolNextStep } from './NextStep';
import { FaqSection } from './site/sections';
import { Container, Kicker } from './site/ui';

interface Props {
  slug: string;
  children: ReactNode;
}

const LINK = 'block rounded-[16px] bg-[var(--lx-mist)] p-4 text-[15px] font-medium transition-colors hover:bg-[var(--lx-mist-ink)]';

/** Shared page for the free tools: title, the tool itself, then how it works, FAQ and links. */
export default function CalculatorLayout({ slug, children }: Props) {
  const used = useRef(false);
  const info = getCalculator(slug);
  if (!info) return null;
  const related = info.relatedPosts.map((s) => getBlogSummary(s)).filter((p) => p !== undefined);
  const others = calculators.filter((c) => c.slug !== slug).sort((a, b) => Number(b.group === info.group) - Number(a.group === info.group)).slice(0, 8);

  return (
    <div className="lx lx-green">
      <Container>
        <header className="mx-auto max-w-[760px] pb-10 pt-28 text-center md:pb-14 md:pt-36">
          <Kicker><Link to="/tools">Free tool</Link></Kicker>
          <h1 className="lx-h2 mt-4">{info.name}</h1>
          <p className="lx-lead mx-auto mt-5 max-w-[560px]">{info.shortDescription}</p>
        </header>

        {/* The first thing typed counts as using the tool. */}
        <div className="mx-auto max-w-[1000px]" onChange={() => { if (!used.current) window.minilytics?.('goal', 'tool_used', { tool: slug }); used.current = true; }}>{children}</div>
        <p className="mt-4 text-center text-[13.5px] text-[var(--lx-mute)]">{info.privacy ?? 'Runs in your browser. Nothing is stored.'}</p>

        <div className="mx-auto max-w-[780px]">
          <ToolFinish slug={slug} />
          <section aria-labelledby="calc-how" className="pt-20 md:pt-28">
            <h2 id="calc-how" className="text-[26px] font-semibold tracking-[-0.03em]">How it works</h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[var(--lx-slate)]">{info.intro}</p>
            <ol className="mt-6 border-t border-[var(--lx-line)]">
              {info.howTo.map((step, i) => (
                <li key={step} className="grid grid-cols-[28px_1fr] border-b border-[var(--lx-line)] py-4 text-[15.5px] leading-[1.6]">
                  <span className="text-[var(--lx-mute)]">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {info.benchmarks && (
            <section aria-labelledby="calc-ranges" className="pt-14">
              <h2 id="calc-ranges" className="text-[26px] font-semibold tracking-[-0.03em]">What is a good result?</h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[var(--lx-slate)]">These are rules of thumb. Your own average is the better guide.</p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-[15px]">
                  <thead className="text-[13.5px] text-[var(--lx-slate)]">
                    <tr className="border-b border-[var(--lx-line)]">
                      {['Metric', 'Weak', 'Acceptable', 'Strong'].map((h) => <th key={h} className="py-3 pr-4 font-medium">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {info.benchmarks.map((b) => (
                      <tr key={b.label} className="border-b border-[var(--lx-line)] text-[var(--lx-slate)]">
                        <td className="py-3 pr-4 text-[var(--lx-ink)]">{b.label}</td><td className="py-3 pr-4">{b.weak}</td><td className="py-3 pr-4">{b.ok}</td><td className="py-3">{b.strong}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <div className="pt-14"><ToolNextStep slug={slug} /></div>
        </div>
      </Container>

      <FaqSection items={info.faq} id="calc-faq" />

      <Container>
        <div className="mx-auto grid max-w-[1000px] gap-10 pb-28 md:grid-cols-2">
          <section aria-labelledby="calc-others">
            <h2 id="calc-others" className="text-[20px] font-semibold tracking-[-0.02em]">More free tools</h2>
            <ul className="mt-4 grid gap-2">
              {others.map((c) => <li key={c.slug}><Link to={`/tools/${c.slug}`} className={LINK}>{c.name}</Link></li>)}
            </ul>
            <Link to="/tools" className="mt-4 inline-block py-2 text-[15px] underline underline-offset-4">See all tools</Link>
          </section>
          {related.length > 0 && (
            <section aria-labelledby="calc-guides">
              <h2 id="calc-guides" className="text-[20px] font-semibold tracking-[-0.02em]">Guides</h2>
              <ul className="mt-4 grid gap-2">
                {related.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className={LINK}>{p.title}</Link></li>)}
              </ul>
            </section>
          )}
        </div>
      </Container>
    </div>
  );
}

/** Inputs on one side, one main answer on the other. */
export function Calculator({ children, label, value, tag, rows, note }: {
  children: ReactNode; label: string; value: string; tag?: ReactNode; rows: { label: string; value: string; tag?: ReactNode }[]; note: string;
}) {
  return (
    <div className="grid rounded-[28px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-2 lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 p-4 sm:p-7">{children}</div>
      <div className="min-w-0 rounded-[22px] bg-[var(--lx-ground)] p-5 sm:p-7">
        <p className="text-[15px] text-[var(--lx-slate)]">{label}</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[44px] font-semibold leading-[1.1] tracking-[-0.045em] tabular-nums sm:text-[56px]">{value}{tag}</p>
        <dl className="mt-7 border-t border-[var(--lx-line)]">
          {rows.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--lx-line)] py-3.5 text-[15px]">
              <dt className="text-[var(--lx-slate)]">{r.label}</dt>
              <dd className="flex items-baseline gap-2.5 text-right font-medium tabular-nums">{r.tag}{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[15px] leading-[1.6] text-[var(--lx-slate)]">{note}</p>
      </div>
    </div>
  );
}

/** A small change next to a number, such as +12%. Without `better` it stays grey: neither good nor bad. */
export function Change({ value, better }: { value: number; better?: boolean }) {
  if (!Number.isFinite(value)) return null;
  const color = better === undefined ? 'text-[var(--lx-mute)]' : better ? 'text-[var(--lx-green)]' : 'text-[var(--lx-amber)]';
  return <span className={`text-[13.5px] font-medium tracking-normal ${color}`}>{value >= 0 ? '+' : ''}{(value * 100).toFixed(0)}%</span>;
}

interface InputProps {
  value: string; onChange: (v: string) => void; prefix?: string; suffix?: string; step?: string; min?: number;
}

/** The number box itself. Pass `label` where no visible label wraps it, as in a table. */
export function NumberInput({ value, onChange, prefix, suffix, step = 'any', min = 0, label }: InputProps & { label?: string }) {
  return (
    <span className="flex h-12 items-center rounded-[14px] border border-[var(--lx-line)] bg-[var(--lx-ground)] px-3 text-[16px] transition-colors focus-within:border-[var(--lx-mute)]">
      {prefix && <span className="mr-1 text-[var(--lx-mute)]">{prefix}</span>}
      <input type="number" inputMode="decimal" aria-label={label} min={min} step={step} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 flex-1 bg-transparent tabular-nums !outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
      {suffix && <span className="ml-2 text-[var(--lx-mute)]">{suffix}</span>}
    </span>
  );
}

export function Field({ label, hint, ...input }: InputProps & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[15px] font-medium">{label}</span>
      <NumberInput {...input} />
      {hint && <span className="mt-1.5 block text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">{hint}</span>}
    </label>
  );
}

export type Band = 'weak' | 'ok' | 'strong' | 'na';

export function Stat({ label, value, band = 'na', note }: { label: string; value: string; band?: Band; note?: string }) {
  const tag = band === 'weak' ? 'Weak' : band === 'ok' ? 'Acceptable' : band === 'strong' ? 'Strong' : null;
  const color = band === 'weak' ? 'text-[var(--lx-amber)]' : band === 'strong' ? 'text-[var(--lx-green)]' : 'text-[var(--lx-slate)]';
  return (
    <div className="rounded-[16px] bg-[var(--lx-mist)] p-4">
      <div className="text-[13.5px] text-[var(--lx-slate)]">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-[-0.03em] tabular-nums">{value}</div>
      {tag && <div className={`mt-1 text-[13px] font-medium ${color}`}>{tag}</div>}
      {note && <div className="mt-2 text-[13px] leading-relaxed text-[var(--lx-slate)]">{note}</div>}
    </div>
  );
}

export const fmtPct = (n: number) => (Number.isFinite(n) ? `${(n * 100).toFixed(1)}%` : '–');
export const fmtMoney = (n: number) => (Number.isFinite(n) ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }) : '–');
/** Whole dollars from $1,000 up and for round amounts, cents otherwise. */
export const fmtShort = (n: number) => {
  const digits = Math.abs(n) >= 1000 || Number.isInteger(n) ? 0 : 2;
  return Number.isFinite(n) ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }) : '–';
};
export const num = (s: string) => { const n = parseFloat(s); return Number.isFinite(n) ? n : NaN; };
