import { motion } from 'framer-motion';
import { featuredProjects } from '../utils/data';

export default function FeaturedProjects() {
  return (
    <section className="mt-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Featured Projects</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Signature developments for modern living.</h2>
        </div>
        <button className="rounded-full border border-white/15 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500">
          View all projects
        </button>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: index * 0.12, duration: 0.65 } }}
            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_40px_60px_rgba(0,0,0,0.16)] transition hover:-translate-y-1"
          >
            <div className="relative overflow-hidden">
              <img src={project.image} alt={project.title} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-blue-600/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                {project.status}
              </span>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>{project.location}</span>
                <span className="font-semibold text-white">{project.price}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm leading-7 text-slate-400">{project.description}</p>
              <button className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                Explore details
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
