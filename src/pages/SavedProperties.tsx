import { motion } from 'framer-motion';

const saved = [
  { title: 'Riverfront Villa', location: 'Pune', budget: '₹ 3.9 Cr' },
  { title: 'Skyline Penthouse', location: 'Mumbai', budget: '₹ 7.6 Cr' },
  { title: 'Executive Apartment', location: 'Bengaluru', budget: '₹ 1.8 Cr' },
];

export default function SavedProperties() {
  return (
    <section className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }} className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Saved Properties</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Your curated shortlist.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Continue exploring the properties you saved for future comparison and inquiries.</p>
      </motion.div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((item) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-7 shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
            <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-4 text-slate-300">{item.location}</p>
            <p className="mt-3 font-semibold text-white">{item.budget}</p>
            <button className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
              View property
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
