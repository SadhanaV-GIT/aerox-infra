import Testimonials from '../components/Testimonials';
import { motion } from 'framer-motion';

export default function TestimonialsPage() {
  return (
    <section className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }} className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Testimonials</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Stories from clients who chose us.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Hear how our premium developments and high-touch service create exceptional ownership experiences.</p>
      </motion.div>
      <Testimonials />
    </section>
  );
}
