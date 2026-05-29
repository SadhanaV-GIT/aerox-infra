import { featuredProjects } from '../utils/data';
import { motion } from 'framer-motion';

export default function OngoingProjects() {
  const ongoing = featuredProjects.filter((project) => project.status === 'Ongoing');

  return (
    <section className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }} className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Ongoing Projects</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Luxury projects currently under development.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Experience upcoming residences designed for premium urban living, with construction progress visible through curated updates.</p>
      </motion.div>
      <div className="grid gap-6 lg:grid-cols-2">
        {ongoing.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: index * 0.12, duration: 0.65 } }}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_30px_60px_rgba(0,0,0,0.15)]"
          >
            <img src={project.image} alt={project.title} className="h-72 w-full object-cover" />
            <div className="p-6">
              <span className="text-sm uppercase tracking-[0.24em] text-blue-300">Progress live</span>
              <h2 className="mt-3 text-2xl font-semibold text-white">{project.title}</h2>
              <p className="mt-3 text-slate-300">{project.description}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
                <span>{project.location}</span>
                <span className="font-semibold text-white">{project.price}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
