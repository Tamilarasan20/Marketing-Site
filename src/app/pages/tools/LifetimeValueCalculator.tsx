import { useState } from 'react';
import CalculatorLayout, { Calculator, Field, fmtShort, num } from '../../components/CalculatorLayout';

export default function LifetimeValueCalculator() {
  const [aov, setAov] = useState('80');
  const [orders, setOrders] = useState('3');
  const [years, setYears] = useState('2');
  const [margin, setMargin] = useState('50');
  const [cac, setCac] = useState('60');

  const yearlyProfit = (num(aov) * num(orders) * num(margin)) / 100;
  const ltv = yearlyProfit * num(years);
  const c = num(cac);
  const ratio = c > 0 ? ltv / c : NaN;
  const payback = yearlyProfit > 0 ? (c / yearlyProfit) * 12 : NaN;

  let note = 'Enter your numbers to see what a customer is worth.';
  if (Number.isFinite(ratio)) {
    if (ratio < 1) note = `You lose ${fmtShort(c - ltv)} on each customer. Lower the cost to win one, or raise repeat orders, before you spend more.`;
    else if (ratio < 3) note = 'Customers pay back what they cost, but below the common 3 to 1 rule of thumb.';
    else note = 'That meets the common 3 to 1 rule of thumb. There may be room to spend more on growth.';
  }

  return (
    <CalculatorLayout slug="customer-lifetime-value">
      <Calculator
        label="A customer is worth"
        value={fmtShort(ltv)}
        rows={[
          { label: 'Value compared with cost', value: Number.isFinite(ratio) ? `${ratio.toFixed(1)} to 1` : '–' },
          { label: 'Time to earn back the cost', value: Number.isFinite(payback) ? `${payback.toFixed(1)} months` : '–' },
          { label: 'Most to pay for 3 to 1', value: fmtShort(ltv / 3) },
        ]}
        note={note}
      >
        <Field label="Average order value" prefix="$" value={aov} onChange={setAov} />
        <div className="grid grid-cols-2 items-end gap-3">
          <Field label="Orders per year" value={orders} onChange={setOrders} />
          <Field label="Years they stay" value={years} onChange={setYears} />
        </div>
        <Field label="Gross margin" suffix="%" value={margin} onChange={setMargin} hint="What is left from a sale after product and delivery." />
        <Field label="Cost to win a customer" prefix="$" value={cac} onChange={setCac} hint="Sales and marketing cost divided by new customers." />
      </Calculator>
    </CalculatorLayout>
  );
}
