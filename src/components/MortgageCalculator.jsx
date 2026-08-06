import { useMemo, useState } from 'react';

export default function MortgageCalculator({ price }) {
  const [downPayment, setDownPayment] = useState(20);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(8.5);

  const emi = useMemo(() => {
    const principal = price * (1 - downPayment / 100);
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    return Math.round((principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1));
  }, [price, downPayment, years, rate]);

  return (
    <div className="card grid gap-4 p-5">
      <h2 className="text-xl font-black">Mortgage Calculator</h2>
      <label className="text-sm font-semibold">Down Payment: {downPayment}%</label>
      <input type="range" min="5" max="60" value={downPayment} onChange={(event) => setDownPayment(Number(event.target.value))} />
      <label className="text-sm font-semibold">Tenure: {years} years</label>
      <input type="range" min="5" max="30" value={years} onChange={(event) => setYears(Number(event.target.value))} />
      <label className="text-sm font-semibold">Interest: {rate}%</label>
      <input type="range" min="6" max="14" step="0.1" value={rate} onChange={(event) => setRate(Number(event.target.value))} />
      <p className="rounded-lg bg-brand-50 p-4 text-lg font-black text-brand-700 dark:bg-brand-900/30 dark:text-brand-100">Estimated EMI: ₹{emi.toLocaleString('en-IN')}</p>
    </div>
  );
}
