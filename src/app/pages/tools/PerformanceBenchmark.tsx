import { useState } from 'react';
import CalculatorLayout, { Field, Stat, fmtMoney, fmtPct, num, type Band } from '../../components/CalculatorLayout';

const FIELDS = [
  { key: 'spend', label: 'Ad spend', prefix: '$' },
  { key: 'impressions', label: 'Impressions' },
  { key: 'clicks', label: 'Link clicks' },
  { key: 'conversions', label: 'Conversions' },
  { key: 'revenue', label: 'Revenue', prefix: '$' },
] as const;

type Period = Record<(typeof FIELDS)[number]['key'], string>;

const ratio = (a: number, b: number) => (b > 0 ? a / b : NaN);

function metrics(p: Period) {
  const spend = num(p.spend), impressions = num(p.impressions), clicks = num(p.clicks), conversions = num(p.conversions), revenue = num(p.revenue);
  return {
    ctr: ratio(clicks, impressions),
    cvr: ratio(conversions, clicks),
    cpc: ratio(spend, clicks),
    cpa: ratio(spend, conversions),
    cpm: ratio(spend, impressions) * 1000,
    roas: ratio(revenue, spend),
  };
}

const fmtX = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : '–');

/** `fix` is what to look at first when that metric is the one that slipped the most. */
const ROWS = [
  { key: 'ctr', label: 'Click-through rate', fmt: fmtPct, higherIsBetter: true, fix: 'Fewer people click after seeing the ad. Test new creative and a clearer offer, and check whether the same people are seeing it too often.' },
  { key: 'cvr', label: 'Conversion rate', fmt: fmtPct, higherIsBetter: true, fix: 'Fewer clicks turn into customers. Check the landing page, price, stock and tracking before you change the ads.' },
  { key: 'cpc', label: 'Cost per click', fmt: fmtMoney, higherIsBetter: false, fix: 'Clicks cost more. Compare CPM and click-through rate to see whether the auction got more expensive or the ad got weaker.' },
  { key: 'cpa', label: 'Cost per conversion', fmt: fmtMoney, higherIsBetter: false, fix: 'Each customer costs more. Look at cost per click and conversion rate: one of them explains the change.' },
  { key: 'cpm', label: 'CPM', fmt: fmtMoney, higherIsBetter: false, fix: 'Reaching people costs more. This is often seasonal competition or an audience that is too narrow.' },
  { key: 'roas', label: 'ROAS', fmt: fmtX, higherIsBetter: true, fix: 'Each dollar of spend brings back less. Check average order value along with cost per conversion.' },
] as const;

export default function PerformanceBenchmark() {
  const [now, setNow] = useState<Period>({ spend: '5000', impressions: '400000', clicks: '5200', conversions: '125', revenue: '11250' });
  const [before, setBefore] = useState<Period>({ spend: '4500', impressions: '380000', clicks: '5300', conversions: '140', revenue: '12600' });

  const current = metrics(now), baseline = metrics(before);
  const results = ROWS.map((row) => {
    const change = baseline[row.key] > 0 ? current[row.key] / baseline[row.key] - 1 : NaN;
    /** Positive when the metric moved the right way. */
    const gain = row.higherIsBetter ? change : -change;
    const band: Band = !Number.isFinite(gain) ? 'na' : gain < -0.1 ? 'weak' : gain <= 0.1 ? 'ok' : 'strong';
    return { ...row, change, gain, band };
  });

  const compared = results.filter((r) => Number.isFinite(r.gain));
  const worst = compared.length > 0 ? compared.reduce((a, b) => (b.gain < a.gain ? b : a)) : undefined;
  const conversions = Math.min(num(now.conversions), num(before.conversions));
  let note = 'Enter both periods to compare them.';
  if (worst) note = worst.band === 'weak' ? `${worst.label} slipped the most. ${worst.fix}` : 'Nothing got more than 10% worse than your baseline. Keep the setup steady and test one change at a time.';

  const column = (title: string, period: Period, set: (p: Period) => void) => (
    <fieldset className="space-y-4 min-w-0">
      <legend className="text-sm font-bold text-gray-900 mb-2">{title}</legend>
      {FIELDS.map((f) => (
        <Field key={f.key} label={f.label} prefix={'prefix' in f ? f.prefix : undefined} value={period[f.key]} onChange={(v) => set({ ...period, [f.key]: v })} />
      ))}
    </fieldset>
  );

  return (
    <CalculatorLayout slug="performance-benchmark-tool">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Your two periods</h2>
          <div className="grid grid-cols-2 gap-4">
            {column('This period', now, setNow)}
            {column('Baseline', before, setBefore)}
          </div>
          {conversions < 30 && <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">Fewer than 30 conversions in one of the periods: small changes may just be chance.</p>}
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {results.map((r) => (
              <Stat key={r.key} label={r.label} value={r.fmt(current[r.key])} band={r.band} note={Number.isFinite(r.change) ? `Was ${r.fmt(baseline[r.key])} · ${r.change >= 0 ? '+' : ''}${(r.change * 100).toFixed(1)}%` : undefined} />
            ))}
          </div>
          <div className="bg-gray-900 text-white rounded-2xl p-6">
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">What to check first</div>
            <p className="text-sm leading-relaxed">{note}</p>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
