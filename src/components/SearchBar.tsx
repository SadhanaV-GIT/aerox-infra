import { motion } from 'framer-motion';

export default function SearchBar() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}
      className="rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_40px_80px_rgba(0,0,0,0.16)] sm:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Find your dream property</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Tailored property search in minutes.</h2>
        </div>
        <button className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
          Start search
        </button>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        {['Budget', 'Location', 'Property Type', 'BHK'].map((label) => (
          <div key={label} className="rounded-3xl bg-slate-900/90 p-4">
            <label className="block text-sm text-slate-400">{label}</label>
            <select className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500">
              <option>{`Select ${label}`}</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
