import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.12)] sm:p-10 lg:px-14 lg:py-16">
      <div className="absolute inset-0 bg-royal-glow opacity-60 blur-3xl"></div>
      <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.85fr] lg:items-center">
        <div className="max-w-2xl">
          <span className="mb-4 inline-flex rounded-full bg-blue-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">
            Luxury Real Estate
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Discover premium living designed for the modern elite.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.8 } }}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-300"
          >
            BlueStone Infra blends artful architecture and intelligent design to create award-winning residences and commercial destinations.
          </motion.p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-500"
            >
              Explore Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-slate-900/80 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500 hover:bg-slate-900"
            >
              Book a consultation
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="group relative overflow-hidden rounded-4xl border border-white/10 bg-slate-950/80 p-5 shadow-glow transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(31,77,255,0.2)] sm:p-6">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80"
              alt="Contemporary living room"
              className="h-72 w-full rounded-[2rem] object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="mt-4 text-sm text-slate-400">Signature experiences</div>
            <h3 className="mt-2 text-xl font-semibold text-white">Seamless premium interiors</h3>
          </div>
          <div className="group relative overflow-hidden rounded-4xl border border-white/10 bg-slate-950/80 p-5 shadow-glow transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(31,77,255,0.2)] sm:p-6">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
              alt="Modern architecture exterior"
              className="h-72 w-full rounded-[2rem] object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="mt-4 text-sm text-slate-400">Private amenities</div>
            <h3 className="mt-2 text-xl font-semibold text-white">Curated spaces for executive living</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
