import { useMemo, useState } from 'react';

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(3500000);
  const [rate, setRate] = useState(7.5);
  const [tenure, setTenure] = useState(20);

  const emi = useMemo(() => {
    const r = rate / 1200;
    const months = tenure * 12;
    if (r === 0) return principal / months;
    return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [principal, rate, tenure]);

  return (
    <section className="mt-16 rounded-[3rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)] sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">EMI Calculator</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Estimate your monthly investment.</h2>
          <p className="mt-4 max-w-xl text-slate-300">Use our calculator to explore premium property affordability with conservative interest assumptions.</p>
        </div>
        <div className="rounded-[2rem] bg-slate-900/80 p-6 text-center shadow-[0_30px_50px_rgba(0,0,0,0.18)]">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Monthly EMI</p>
          <p className="mt-4 text-4xl font-semibold text-white">₹{emi.toFixed(0).toLocaleString()}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <label className="space-y-3 rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
          Loan amount
          <input
            type="range"
            min="1000000"
            max="15000000"
            step="100000"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-white">₹{principal.toLocaleString()}</span>
        </label>
        <label className="space-y-3 rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
          Interest rate
          <input
            type="range"
            min="5"
            max="12"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-white">{rate.toFixed(1)}%</span>
        </label>
        <label className="space-y-3 rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
          Tenure (years)
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-white">{tenure} years</span>
        </label>
      </div>
    </section>
  );
}
