import { motion } from 'framer-motion';
import { propertyFilters } from '../utils/data';

export default function PropertyFilter() {
  return (
    <section className="mt-16 rounded-[3rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Property Filters</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Search across budget, location and space.</h2>
        </div>
        <button className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
          Reset filters
        </button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(propertyFilters).map(([label, options]) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-5"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{label}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {(options as string[]).map((option) => (
                <button
                  type="button"
                  key={option}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-200 transition hover:border-blue-500 hover:text-white"
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
