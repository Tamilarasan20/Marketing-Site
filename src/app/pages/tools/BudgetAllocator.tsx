import { useState } from 'react';
import CalculatorLayout, { Field, Stat, fmtMoney, num } from '../../components/CalculatorLayout';

interface Channel { name: string; spend: string; revenue: string; }

const START: Channel[] = [
  { name: 'Meta ads', spend: '4000', revenue: '12000' },
  { name: 'Google Ads', spend: '3000', revenue: '12000' },
  { name: 'TikTok ads', spend: '2000', revenue: '3000' },
  { name: 'Email and SMS', spend: '500', revenue: '4000' },
];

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
  const [testShare, setTestShare] = useState('10');
  const [maxRaise, setMaxRaise] = useState('50');
  const [channels, setChannels] = useState(START);

  const setCell = (index: number, key: 'spend' | 'revenue', value: string) =>
    setChannels((rows) => rows.map((row, i) => (i === index ? { ...row, [key]: value } : row)));

  const total = amount(budget);
  const test = total * Math.min(1, amount(testShare) / 100);
  const spend = channels.map((c) => amount(c.spend));
  const revenue = channels.map((c) => amount(c.revenue));
  const caps = spend.map((s) => s * (1 + amount(maxRaise) / 100));
  const { plan, left } = allocate(total - test, revenue, caps);

  const paused = channels.filter((_, i) => spend[i] > 0 && revenue[i] === 0).map((c) => c.name);
  let note = 'Enter a budget, and last month’s spend and revenue for at least one channel.';
  if (total > 0 && plan.some((p) => p > 0)) {
    note = left > 0.5
      ? `${fmtMoney(left)} is not placed, because every earning channel has reached the most you allow it to grow. Hold it back, add it to tests, or raise the growth limit.`
      : 'Make the changes in steps over two to three weeks, then update the numbers and run this again. A channel’s past return rarely holds in full once it gets more budget.';
    if (paused.length > 0) note += ` No revenue was recorded for ${paused.join(', ')}. Check the tracking before you stop spending there.`;
  }

  return (
    <CalculatorLayout slug="marketing-budget-allocator">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Budget and last month</h2>
          <Field label="Next month’s total budget" prefix="$" value={budget} onChange={setBudget} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Keep for tests" suffix="%" value={testShare} onChange={setTestShare} />
            <Field label="Most a channel can grow" suffix="%" value={maxRaise} onChange={setMaxRaise} />
          </div>
          {channels.map((c, i) => (
            <fieldset key={c.name}>
              <legend className="text-sm font-bold text-gray-900 mb-2">{c.name}</legend>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Spend" prefix="$" value={c.spend} onChange={(v) => setCell(i, 'spend', v)} />
                <Field label="Revenue" prefix="$" value={c.revenue} onChange={(v) => setCell(i, 'revenue', v)} />
              </div>
            </fieldset>
          ))}
          <p className="text-xs text-gray-500 leading-relaxed">Set a channel to 0 if you do not use it. Pay for new channels from the test budget.</p>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {channels.map((c, i) => (
              <Stat key={c.name} label={c.name} value={fmtMoney(plan[i])} note={spend[i] > 0 ? `Was ${fmtMoney(spend[i])} · ROAS ${(revenue[i] / spend[i]).toFixed(2)}` : 'Not in use'} />
            ))}
            <Stat label="Test budget" value={fmtMoney(test)} />
            <Stat label="Not placed" value={fmtMoney(left)} />
          </div>
          <div className="bg-gray-900 text-white rounded-2xl p-6">
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">How to use this plan</div>
            <p className="text-sm leading-relaxed">{note}</p>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
