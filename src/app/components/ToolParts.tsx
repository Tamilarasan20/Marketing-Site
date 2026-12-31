import { useRef, type ReactNode } from 'react';
import { useCopy } from './NextStep';

/** Shared parts of the search tools: the two-sided frame, text boxes and the result to copy. */

const BOX = 'w-full rounded-[14px] border border-[var(--lx-line)] bg-[var(--lx-ground)] px-3 text-[16px] transition-colors !outline-none focus:border-[var(--lx-mute)]';

export function ToolFrame({ children, result }: { children: ReactNode; result: ReactNode }) {
  return (
    <div className="grid rounded-[28px] border border-[var(--lx-line)] bg-[var(--lx-mist)] p-2 lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 p-4 sm:p-7">{children}</div>
      <div className="min-w-0 rounded-[22px] bg-[var(--lx-ground)] p-5 sm:p-7">{result}</div>
    </div>
  );
}

interface TextProps { label: string; value: string; onChange: (v: string) => void; hint?: string; placeholder?: string; type?: string; rows?: number; mono?: boolean }

/** One line, or a bigger box when `rows` is set. */
export function TextField({ label, value, onChange, hint, placeholder, type = 'text', rows, mono }: TextProps) {
  const shared = { value, placeholder, spellCheck: !mono && !type.match(/url/), onChange: (e: { target: { value: string } }) => onChange(e.target.value) };
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[15px] font-medium">{label}</span>
      {rows
        ? <textarea {...shared} rows={rows} className={`${BOX} block resize-y py-3 leading-[1.6] ${mono ? 'font-mono !text-[14px]' : ''}`} />
        : <input {...shared} type={type === 'url' ? 'text' : type} inputMode={type === 'url' ? 'url' : type === 'number' ? 'decimal' : undefined} autoCapitalize={type === 'url' ? 'none' : undefined} className={`${BOX} h-12`} />}
      {hint && <span className="mt-1.5 block text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">{hint}</span>}
    </label>
  );
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [value: string, label: string][] }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[15px] font-medium">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${BOX} h-12`}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
}

/** A yes or no choice with a line about what it does. */
export function CheckField({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 py-1">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-[18px] shrink-0 accent-[var(--lx-ink)]" />
      <span className="text-[15px] font-medium">{label}{hint && <span className="mt-0.5 block text-[13.5px] font-normal leading-[1.5] text-[var(--lx-slate)]">{hint}</span>}</span>
    </label>
  );
}

/** Picks one of a few ways to use the tool. */
export function Choices<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [value: T, label: string][] }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors ${v === value ? 'border-[var(--lx-ink)] bg-[var(--lx-ink)] text-[var(--lx-ground)]' : 'border-[var(--lx-line)] hover:border-[var(--lx-mute)]'}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

export const PLAIN_BUTTON = 'min-h-11 rounded-full border border-[var(--lx-line)] px-4 text-[14px] font-medium transition-colors hover:border-[var(--lx-mute)]';
export const MAIN_BUTTON = 'min-h-12 rounded-full bg-[var(--lx-ink)] px-6 text-[15px] font-semibold text-[var(--lx-ground)] transition-opacity hover:opacity-85 disabled:opacity-50';

/** The finished text with a copy button. */
export function Output({ title, text, tool, ready = true }: { title: string; text: string; tool: string; ready?: boolean }) {
  const box = useRef<HTMLPreElement>(null);
  const { said, copy } = useCopy(text, () => window.minilytics?.('goal', 'tool_copy', { tool }), () => box.current && window.getSelection()?.selectAllChildren(box.current));
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{title}</h2>
        <button type="button" onClick={copy} disabled={!ready} className={MAIN_BUTTON}><span aria-live="polite">{said ?? 'Copy'}</span></button>
      </div>
      <pre ref={box} tabIndex={0} className="mt-4 max-h-[460px] overflow-auto whitespace-pre-wrap rounded-[16px] bg-[var(--lx-mist)] p-4 font-mono text-[13.5px] leading-[1.65] [overflow-wrap:anywhere]">{text}</pre>
    </div>
  );
}

const TONES = { good: 'text-[var(--lx-green)]', warn: 'text-[var(--lx-amber)]', plain: 'text-[var(--lx-slate)]' };

export function Mark({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return <span className={`shrink-0 text-[14px] font-medium ${TONES[tone]}`}>{children}</span>;
}

/** Things to correct, read out when they change. */
export function Problems({ items }: { items: string[] }) {
  return (
    <div role="status">
      {items.length > 0 && <ul className="mt-4 grid gap-1.5 text-[14.5px] leading-[1.55] text-[var(--lx-amber)]">{items.map((p) => <li key={p}>{p}</li>)}</ul>}
    </div>
  );
}
