import { useState, type FormEvent } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';
import { MAIN_BUTTON, Mark, TextField } from '../../components/ToolParts';
import type { AeoReport, Status } from '@/lib/aeo';

const MARKS: Record<Status, [tone: 'good' | 'warn' | 'plain', word: string]> = { good: ['good', 'Good'], improve: ['plain', 'Improve'], fix: ['warn', 'Fix'] };
const ORDER: Status[] = ['fix', 'improve', 'good'];

const summary = (score: number) => (score >= 85 ? 'AI can read and quote this page.' : score >= 60 ? 'AI can read this page, with some things to improve.' : 'AI will have a hard time with this page.');

export default function AeoChecker() {
  const [address, setAddress] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState<AeoReport>();

  const run = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    setReport(undefined);
    try {
      const res = await fetch('/api/aeo-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: address }) });
      const body = (await res.json()) as AeoReport & { error?: string };
      if (!res.ok) throw new Error(body.error);
      setReport(body);
      window.minilytics?.('goal', 'tool_result', { tool: 'aeo-checker' });
    } catch (err) {
      // Anything but our own message, such as no connection, gets a plain one.
      const own = err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError) && err.message;
      setError(own || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const toDo = report?.checks.filter((c) => c.status !== 'good').length ?? 0;

  return (
    <CalculatorLayout slug="aeo-checker">
      <div className="mx-auto max-w-[780px] rounded-[28px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-2">
        <form onSubmit={run} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7">
          <TextField label="Website link" type="url" value={address} onChange={setAddress} placeholder="yoursite.com/page" />
          <button type="submit" disabled={busy || !address.trim()} className={MAIN_BUTTON}>{busy ? 'Checking…' : 'Check my page'}</button>
        </form>

        <div aria-live="polite">
          {error && <p className="px-4 pb-6 text-[15px] leading-[1.6] text-[var(--lx-amber)] sm:px-7">{error}</p>}
          {busy && <p className="px-4 pb-6 text-[15px] text-[var(--lx-slate)] sm:px-7">Reading your page. This takes a few seconds.</p>}
          {report && (
            <div className="rounded-[22px] bg-[var(--lx-ground)] p-5 sm:p-7">
              <p className="text-[14px] text-[var(--lx-slate)] [overflow-wrap:anywhere]">{report.url}</p>
              <p className="mt-2 text-[56px] font-semibold leading-[1.1] tracking-[-0.045em] tabular-nums">{report.score}<span className="text-[20px] font-medium tracking-normal text-[var(--lx-mute)]"> / 100</span></p>
              <h2 className="mt-2 text-[20px] font-semibold tracking-[-0.02em]">{summary(report.score)}</h2>
              <p className="mt-1 text-[15px] text-[var(--lx-slate)]">{toDo ? `${toDo} thing${toDo > 1 ? 's' : ''} to work on, most important first.` : 'Nothing to work on.'}</p>

              <ul className="mt-6 border-t border-[var(--lx-line)]">
                {ORDER.flatMap((s) => report.checks.filter((c) => c.status === s)).map((c) => (
                  <li key={c.id} className="border-b border-[var(--lx-line)] py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[16px] font-medium">{c.label}</h3>
                      <Mark tone={MARKS[c.status][0]}>{MARKS[c.status][1]}</Mark>
                    </div>
                    <p className="mt-1 text-[15px] leading-[1.6] text-[var(--lx-slate)] [overflow-wrap:anywhere]">{c.detail}</p>
                    {c.fix && <p className="mt-1.5 text-[15px] leading-[1.6]">{c.fix}</p>}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[14px] leading-[1.6] text-[var(--lx-slate)]">This score shows how ready the page is for AI answers. It does not show whether AI already mentions your brand.</p>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
