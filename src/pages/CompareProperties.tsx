import { motion } from 'framer-motion';

const comparison = [
  { label: 'Project', value: 'Azure Heights vs. Mira Terrace' },
  { label: 'Location', value: 'Mumbai vs. Bengaluru' },
  { label: 'Size', value: '4 BHK vs. 3 BHK' },
  { label: 'Price', value: '₹ 7.6 Cr vs. ₹ 4.2 Cr' },
  { label: 'Amenities', value: 'Pool, Lounge, Concierge vs. Spa, Gym, Terrace' },
];

export default function CompareProperties() {
  return (
    <section className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }} className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Compare Properties</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Select the ideal luxury property with confidence.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Compare features, pricing, and lifestyle details side by side.</p>
      </motion.div>
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
        <div className="grid gap-4 sm:grid-cols-2">
          {comparison.map((item) => (
            <div key={item.label} className="flex items-start justify-between gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</span>
              <span className="max-w-sm text-sm font-semibold text-white">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
