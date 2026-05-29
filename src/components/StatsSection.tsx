import { motion } from 'framer-motion';
import { stats } from '../utils/data';

export default function StatsSection() {
  return (
    <section className="mt-16 rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)] sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.6 }}
            className="rounded-[2rem] bg-slate-900/75 p-6 text-center"
          >
            <p className="text-4xl font-semibold text-white">{item.value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
