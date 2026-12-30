import { useState } from 'react';
import CalculatorLayout, { Field, Stat, fmtMoney, fmtPct, num } from '../../components/CalculatorLayout';

export default function MarketingRoiCalculator() {
  const [adSpend, setAdSpend] = useState('5000');
  const [otherCosts, setOtherCosts] = useState('1000');
  const [revenue, setRevenue] = useState('24000');
  const [margin, setMargin] = useState('50');
  const [targetRoi, setTargetRoi] = useState('50');

  const spend = num(adSpend), other = num(otherCosts), rev = num(revenue), m = num(margin) / 100, target = num(targetRoi) / 100;
  const cost = spend + other;
  const profit = rev * m - cost;
  const roi = cost > 0 ? profit / cost : NaN;
  const roas = spend > 0 ? rev / spend : NaN;
  const breakEvenRevenue = m > 0 ? cost / m : NaN;
  const targetRevenue = m > 0 ? (cost * (1 + target)) / m : NaN;

  let note = 'Enter your costs, revenue and gross margin to see the return.';
  if (Number.isFinite(roi)) {
    if (roi < 0) note = `This campaign lost ${fmtMoney(-profit)} after product and marketing costs.${Number.isFinite(breakEvenRevenue) ? ` At this cost it needs ${fmtMoney(breakEvenRevenue)} in revenue to break even.` : ''} Check that tracking caught every sale before you cut it.`;
    else if (Number.isFinite(targetRevenue) && rev < targetRevenue) note = `The campaign made ${fmtMoney(profit)}, but it is below your target. It needs ${fmtMoney(targetRevenue - rev)} more revenue at the same cost to get there.`;
    else if (Number.isFinite(targetRevenue)) note = `The campaign made ${fmtMoney(profit)} and meets your target. If you spend more, raise the budget in steps and recalculate: returns usually fall as spend grows.`;
    else note = `The campaign made ${fmtMoney(profit)} after product and marketing costs.`;
  }

  return (
    <CalculatorLayout slug="ai-roi-calculator">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Campaign numbers</h2>
          <Field label="Ad spend" prefix="$" value={adSpend} onChange={setAdSpend} />
          <Field label="Other marketing costs" prefix="$" value={otherCosts} onChange={setOtherCosts} hint="Creative, tools, agency or freelancer fees. Enter 0 if there are none." />
          <Field label="Revenue from the campaign" prefix="$" value={revenue} onChange={setRevenue} hint="Use the same date range as the costs." />
          <Field label="Gross margin" suffix="%" value={margin} onChange={setMargin} hint="What is left from each sale after product and delivery costs." />
          <Field label="ROI you want" suffix="%" value={targetRoi} onChange={setTargetRoi} hint="50% means earning $1.50 back for every $1 of cost." />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Marketing ROI" value={fmtPct(roi)} note="Profit ÷ total cost" />
            <Stat label="Profit after marketing" value={fmtMoney(profit)} />
            <Stat label="ROAS" value={Number.isFinite(roas) ? roas.toFixed(2) : '–'} note="Revenue ÷ ad spend" />
            <Stat label="Total cost" value={fmtMoney(cost)} />
            <Stat label="Break-even revenue" value={fmtMoney(breakEvenRevenue)} />
            <Stat label="Revenue for your target" value={fmtMoney(targetRevenue)} />
          </div>
          <div className="bg-gray-900 text-white rounded-2xl p-6">
            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">What this means</div>
            <p className="text-sm leading-relaxed">{note}</p>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
