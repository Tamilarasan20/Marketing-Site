import { Fragment, useState } from 'react';
import CalculatorLayout, { Calculator, Change, Field, NumberInput, fmtShort, num } from '../../components/CalculatorLayout';

interface Channel { name: string; spend: string; revenue: string; }

const START: Channel[] = [
  { name: 'Meta ads', spend: '4000', revenue: '12000' },
  { name: 'Google Ads', spend: '3000', revenue: '12000' },
  { name: 'TikTok ads', spend: '2000', revenue: '3000' },
  { name: 'Email, SMS', spend: '500', revenue: '4000' },
];

/** The part kept back to try new things, and the most one channel can grow in a month. The FAQ states both. */
const TEST_SHARE = 0.1;
const MAX_RAISE = 0.5;

/** Blank or negative cells count as zero, so one empty row does not break the plan. */
const amount = (s: string) => Math.max(0, num(s) || 0);

/**
 * Split `budget` by each channel's share of revenue, never above its cap.
 * What a capped channel cannot take is shared again among the rest; anything still left is returned.
 */
function allocate(budget: number, revenue: number[], caps: number[]) {
  const plan = revenue.map(() => 0);
  let left = budget;
  let open = revenue.map((_, i) => i).filter((i) => revenue[i] > 0 && caps[i] > 0);
  while (open.length > 0 && left > 0) {
    const total = open.reduce((sum, i) => sum + revenue[i], 0);
    const capped = open.filter((i) => (left * revenue[i]) / total >= caps[i]);
    if (capped.length === 0) {
      for (const i of open) plan[i] = (left * revenue[i]) / total;
      left = 0;
    } else {
      for (const i of capped) { plan[i] = caps[i]; left -= caps[i]; }
      open = open.filter((i) => !capped.includes(i));
    }
  }
  return { plan, left: Math.max(0, left) };
}

export default function BudgetAllocator() {
  const [budget, setBudget] = useState('10000');
  const [channels, setChannels] = useState(START);

  const setCell = (index: number, key: 'spend' | 'revenue', value: string) =>
    setChannels((rows) => rows.map((row, i) => (i === index ? { ...row, [key]: value } : row)));

  const total = amount(budget);
  const test = total * TEST_SHARE;
  const spend = channels.map((c) => amount(c.spend));
  const revenue = channels.map((c) => amount(c.revenue));
  const { plan, left } = allocate(total - test, revenue, spend.map((s) => s * (1 + MAX_RAISE)));
  const placed = plan.reduce((sum, p) => sum + p, 0);
  const noRevenue = channels.filter((_, i) => spend[i] > 0 && revenue[i] === 0).map((c) => c.name);

  let note = 'Enter a budget, and last month’s numbers for at least one channel.';
  if (placed > 0) {
    if (noRevenue.length > 0) note = `No revenue was recorded for ${noRevenue.join(' or ')}. Check the tracking before you stop spending there.`;
    else if (left > 0.5) note = 'Every channel has reached its limit of 50% growth. Hold the rest back, or use it for tests.';
    else note = 'Make the change in steps over two to three weeks, then run this again with new numbers.';
  }

  return (
    <CalculatorLayout slug="marketing-budget-allocator">
      <Calculator
        label="To spend on your channels"
        value={fmtShort(Math.round(placed))}
        rows={[
          ...channels.map((c, i) => ({
            label: c.name,
            value: fmtShort(Math.round(plan[i])),
            tag: spend[i] > 0 && placed > 0 ? <Change value={plan[i] / spend[i] - 1} /> : undefined,
          })),
          { label: 'Kept for tests', value: fmtShort(Math.round(test)) },
          ...(left > 0.5 ? [{ label: 'Held back', value: fmtShort(Math.round(left)) }] : []),
        ]}
        note={note}
      >
        <Field label="Next month’s budget" prefix="$" value={budget} onChange={setBudget} />
        <div className="grid grid-cols-3 items-center gap-2.5 text-[15px]">
          <span className="font-medium">Last month</span>
          <span className="text-[13.5px] text-[var(--lx-slate)]">Spend</span>
          <span className="text-[13.5px] text-[var(--lx-slate)]">Revenue</span>
          {channels.map((c, i) => (
            <Fragment key={c.name}>
              <span>{c.name}</span>
              <NumberInput label={`${c.name} spend`} prefix="$" value={c.spend} onChange={(v) => setCell(i, 'spend', v)} />
              <NumberInput label={`${c.name} revenue`} prefix="$" value={c.revenue} onChange={(v) => setCell(i, 'revenue', v)} />
            </Fragment>
          ))}
        </div>
        <p className="text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">Enter 0 for channels you do not use.</p>
      </Calculator>
    </CalculatorLayout>
  );
}
