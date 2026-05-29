import { motion } from 'framer-motion';

const items = [
  { title: 'Cultivated craftsmanship', description: 'Curated finishes, premium materials, and meticulous detailing throughout every residence.' },
  { title: 'Curated urban addresses', description: 'Strategically located projects with strong connectivity, lifestyle amenities, and quiet privacy.' },
  { title: 'Expert advisory support', description: 'End-to-end guidance from design concept to possession, tailored for high-value living.' },
];

export default function WhyChooseUs() {
  return (
    <section className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div className="rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Why choose BlueStone</p>
        <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">A refined experience for discerning property buyers.</h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
          Our architectural vision, premium service, and thoughtfully designed homes create an exceptional living journey that outshines ordinary real estate.
        </p>
      </div>
      <div className="grid gap-5">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.12)]"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{`0${index + 1}`}</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-slate-400">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
