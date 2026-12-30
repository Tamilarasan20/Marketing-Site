import { useState } from 'react';
import CalculatorLayout, { Field, Stat, fmtMoney, num, type Band } from '../../components/CalculatorLayout';

function bandRatio(r: number): Band { return !Number.isFinite(r) ? 'na' : r < 1 ? 'weak' : r < 3 ? 'ok' : 'strong'; }

export default function LifetimeValueCalculator() {
  const [aov, setAov] = useState('80');
  const [orders, setOrders] = useState('3');
  const [years, setYears] = useState('2');
  const [margin, setMargin] = useState('50');
  const [cac, setCac] = useState('60');

  const a = num(aov), o = num(orders), y = num(years), m = num(margin) / 100, c = num(cac);
  const revenue = a * o * y;
  const ltv = revenue * m;
  const ratio = c > 0 ? ltv / c : NaN;
  const monthlyProfit = (a * o * m) / 12;
  const payback = monthlyProfit > 0 ? c / monthlyProfit : NaN;
  const lifetimeMonths = y * 12;

  let note = 'Enter your customer numbers to see what a customer is worth.';
  if (Number.isFinite(ratio)) {
    if (ratio < 1) note = `Each customer costs ${fmtMoney(c - ltv)} more to win than they bring in. Lower the acquisition cost, or raise order value, margin or repeat orders, before you spend more.`;
    else if (ratio < 3) note = `Customers pay back what they cost, but below the common 3 to 1 rule of thumb. Getting there means a CAC of ${fmtMoney(ltv / 3)} or less, or more repeat orders.`;
    else note = `You earn ${ratio.toFixed(1)} times what a customer costs. There may be room to spend more on growth. Watch the payback time, because that is how long your cash is tied up.`;
  }

  return (
    <CalculatorLayout slug="customer-lifetime-value">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Average customer</h2>
          <Field label="Average order value" prefix="$" value={aov} onChange={setAov} hint="For subscriptions, use the price of one billing period." />
          <Field label="Orders per year" value={orders} onChange={setOrders} hint="Total orders in a year divided by unique customers. Use 12 for a monthly subscription." />
          <Field label="Years a customer stays" suffix="years" value={years} onChange={setYears} hint="If you are not sure, use 1 for a cautious result." />
          <Field label="Gross margin" suffix="%" value={margin} onChange={setMargin} hint="What is left from each sale after product and delivery costs." />
          <Field label="Cost to win a customer (CAC)" prefix="$" value={cac} onChange={setCac} hint="Sales and marketing cost divided by new customers." />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Lifetime value" value={fmtMoney(ltv)} note="Gross profit per customer" />
            <Stat label="LTV to CAC" value={Number.isFinite(ratio) ? `${ratio.toFixed(1)} : 1` : '–'} band={bandRatio(ratio)} />
            <Stat label="Lifetime revenue" value={fmtMoney(revenue)} />
            <Stat label="CAC payback" value={Number.isFinite(payback) ? `${payback.toFixed(1)} months` : '–'} note={payback > lifetimeMonths ? 'Longer than the customer stays' : undefined} band={payback > lifetimeMonths ? 'weak' : 'na'} />
            <Stat label="Break-even CAC" value={fmtMoney(ltv)} note="Above this you lose money" />
            <Stat label="CAC for 3 : 1" value={fmtMoney(ltv / 3)} />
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
