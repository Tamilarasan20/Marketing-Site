import { Fragment, useState } from 'react';
import CalculatorLayout, { Calculator, Change, NumberInput, fmtMoney, fmtPct, num } from '../../components/CalculatorLayout';

const FIELDS: { key: 'spend' | 'impressions' | 'clicks' | 'conversions' | 'revenue'; label: string; prefix?: string }[] = [
  { key: 'spend', label: 'Ad spend', prefix: '$' },
  { key: 'impressions', label: 'Impressions' },
  { key: 'clicks', label: 'Link clicks' },
  { key: 'conversions', label: 'Conversions' },
  { key: 'revenue', label: 'Revenue', prefix: '$' },
];

type Period = Record<(typeof FIELDS)[number]['key'], string>;

const ratio = (a: number, b: number) => (b > 0 ? a / b : NaN);

function metrics(p: Period) {
  const spend = num(p.spend), impressions = num(p.impressions), clicks = num(p.clicks), conversions = num(p.conversions), revenue = num(p.revenue);
  return {
    cpa: ratio(spend, conversions),
    roas: ratio(revenue, spend),
    cvr: ratio(conversions, clicks),
    cpc: ratio(spend, clicks),
    ctr: ratio(clicks, impressions),
    cpm: ratio(spend, impressions) * 1000,
  };
}

const fmtX = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : '–');

/** The first row is the main answer. `fix` is what to look at when that metric slipped the most. */
const ROWS = [
  { key: 'cpa', label: 'Cost per conversion', fmt: fmtMoney, higherIsBetter: false, fix: 'Look at cost per click and conversion rate: they explain the change.' },
  { key: 'roas', label: 'ROAS', fmt: fmtX, higherIsBetter: true, fix: 'Check average order value along with cost per conversion.' },
  { key: 'cvr', label: 'Conversion rate', fmt: fmtPct, higherIsBetter: true, fix: 'Check the landing page, price, stock and tracking before you change the ads.' },
  { key: 'cpc', label: 'Cost per click', fmt: fmtMoney, higherIsBetter: false, fix: 'Compare CPM and click-through rate to see if the auction got dearer or the ad got weaker.' },
  { key: 'ctr', label: 'Click-through rate', fmt: fmtPct, higherIsBetter: true, fix: 'Test new creative and a clearer offer.' },
  { key: 'cpm', label: 'CPM', fmt: fmtMoney, higherIsBetter: false, fix: 'This is often seasonal competition or an audience that is too narrow.' },
] as const;

export default function PerformanceBenchmark() {
  const [now, setNow] = useState<Period>({ spend: '5000', impressions: '400000', clicks: '5200', conversions: '125', revenue: '11250' });
  const [before, setBefore] = useState<Period>({ spend: '4500', impressions: '380000', clicks: '5300', conversions: '140', revenue: '12600' });

  const current = metrics(now), baseline = metrics(before);
  const [main, ...rows] = ROWS.map((row) => {
    const change = baseline[row.key] > 0 ? current[row.key] / baseline[row.key] - 1 : NaN;
    /** Positive when the metric moved the right way. */
    const gain = row.higherIsBetter ? change : -change;
    const better = Math.abs(gain) < 0.005 ? undefined : gain > 0;
    return { label: row.label, fix: row.fix, gain, value: row.fmt(current[row.key]), tag: <Change value={change} better={better} /> };
  });

  const compared = [main, ...rows].filter((r) => Number.isFinite(r.gain));
  let note = 'Enter both periods to compare them.';
  if (compared.length > 0) {
    const worst = compared.reduce((a, b) => (b.gain < a.gain ? b : a));
    note = worst.gain < -0.1 ? `${worst.label} slipped the most. ${worst.fix}` : 'Nothing got more than 10% worse. Keep the setup steady and test one change at a time.';
    if (Math.min(num(now.conversions), num(before.conversions)) < 30) note += ' With fewer than 30 conversions in a period, small changes may be chance.';
  }

  return (
    <CalculatorLayout slug="performance-benchmark-tool">
      <Calculator label={main.label} value={main.value} tag={main.tag} rows={rows} note={note}>
        <div className="grid grid-cols-3 items-center gap-2.5 text-[15px]">
          <span />
          <span className="text-[13.5px] text-[var(--lx-slate)]">Now</span>
          <span className="text-[13.5px] text-[var(--lx-slate)]">Before</span>
          {FIELDS.map((f) => (
            <Fragment key={f.key}>
              <span>{f.label}</span>
              <NumberInput label={`${f.label} now`} prefix={f.prefix} value={now[f.key]} onChange={(v) => setNow({ ...now, [f.key]: v })} />
              <NumberInput label={`${f.label} before`} prefix={f.prefix} value={before[f.key]} onChange={(v) => setBefore({ ...before, [f.key]: v })} />
            </Fragment>
          ))}
        </div>
        <p className="text-[13.5px] leading-[1.5] text-[var(--lx-slate)]">Use two periods of the same length.</p>
      </Calculator>
    </CalculatorLayout>
  );
}
