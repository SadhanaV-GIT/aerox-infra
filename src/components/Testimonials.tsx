import { motion } from 'framer-motion';
import { testimonials } from '../utils/data';

export default function Testimonials() {
  return (
    <section className="mt-16 rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)] sm:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Client Stories</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Trusted by buyers who choose premium living.</h2>
        </div>
        <div className="text-sm text-slate-400">Experience refined residences with unparalleled support at every step.</div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.65 }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6"
          >
            <div className="flex items-center gap-4">
              <img src={item.avatar} alt={item.name} className="h-14 w-14 rounded-2xl object-cover" />
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">“{item.quote}”</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
