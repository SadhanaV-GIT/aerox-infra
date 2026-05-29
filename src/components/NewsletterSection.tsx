import { motion } from 'framer-motion';

export default function NewsletterSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16 overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-r from-slate-900/80 via-slate-950/80 to-slate-900/80 p-8 shadow-[0_40px_100px_rgba(0,0,0,0.18)] sm:p-10"
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Newsletter</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Stay ahead of premium launches.</h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Join our insider list for first access to upcoming residences, broker previews, and exclusive investment opportunities.
          </p>
        </div>
        <form className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.14)]">
          <label className="text-sm text-slate-300">Your email</label>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="name@domain.com"
              className="min-w-0 flex-1 rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-3 text-white outline-none focus:border-blue-500"
            />
            <button className="rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
              Subscribe
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-500">No spam. Only premium property insights and release updates.</p>
        </form>
      </div>
    </motion.section>
  );
}
