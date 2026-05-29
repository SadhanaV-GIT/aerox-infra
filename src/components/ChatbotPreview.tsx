import { motion } from 'framer-motion';

export default function ChatbotPreview() {
  return (
    <section className="mt-16 rounded-[3rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">AI Concierge</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Interactive property guidance powered by AI.</h2>
          <p className="mt-4 text-slate-300">
            Preview intelligent recommendations, property insights and tailored assistance from our digital concierge interface.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-[2.5rem] border border-white/10 bg-slate-900/80 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.15)]"
        >
          <div className="mb-4 flex items-center justify-between rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-300">
            <span>BlueStone AI</span>
            <span className="rounded-full bg-blue-600/20 px-3 py-1 text-blue-200">Live</span>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-3xl bg-slate-950/90 p-4">
              <p className="font-semibold text-white">Hi! Looking for a luxury investment?</p>
              <p className="mt-2 text-slate-400">Ask me for properties under ₹5Cr with premium amenities in Mumbai or Pune.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-4">
              <p className="font-semibold text-white">Suggested action</p>
              <p className="mt-2 text-slate-400">View virtual tours, compare elite projects, or schedule a custom viewing.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
