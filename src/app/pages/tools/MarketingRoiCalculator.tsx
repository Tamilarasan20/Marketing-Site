import { useState } from 'react';
import CalculatorLayout, { Calculator, Field, fmtPct, fmtShort, num } from '../../components/CalculatorLayout';

export default function MarketingRoiCalculator() {
  const [cost, setCost] = useState('6000');
  const [revenue, setRevenue] = useState('24000');
  const [margin, setMargin] = useState('50');

  const c = num(cost), rev = num(revenue), m = num(margin) / 100;
  const profit = rev * m - c;
  const roi = c > 0 ? profit / c : NaN;

  let note = 'Enter all three numbers to see the return.';
  if (Number.isFinite(roi)) {
    if (roi < 0) note = 'This campaign lost money. Check that tracking caught every sale before you cut it.';
    else if (roi === 0) note = 'This campaign broke even. It covered its costs and made no profit.';
    else note = 'This campaign made money. If you spend more, go up in steps, because returns usually fall as spend grows.';
  }

  return (
    <CalculatorLayout slug="ai-roi-calculator">
      <Calculator
        label="Marketing ROI"
        value={fmtPct(roi)}
        rows={[
          { label: 'Profit', value: fmtShort(profit) },
          { label: 'Break-even revenue', value: fmtShort(m > 0 ? c / m : NaN) },
          { label: 'Revenue per $1 spent', value: fmtShort(c > 0 ? rev / c : NaN) },
        ]}
        note={note}
      >
        <Field label="Total marketing cost" prefix="$" value={cost} onChange={setCost} hint="Ad spend, creative, tools and fees." />
        <Field label="Revenue from the campaign" prefix="$" value={revenue} onChange={setRevenue} />
        <Field label="Gross margin" suffix="%" value={margin} onChange={setMargin} hint="What is left from a sale after product and delivery." />
      </Calculator>
    </CalculatorLayout>
  );
}
