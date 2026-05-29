import { motion } from 'framer-motion';

export default function AdminDashboardPreview() {
  return (
    <section className="mt-16 rounded-[3rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Dashboard</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Admin UI for property management.</h2>
          <p className="mt-4 max-w-xl text-slate-300">Visualize occupancy, compare favorites, manage listings and brochure requests in a single premium console.</p>
        </div>
        <div className="rounded-[2.5rem] border border-white/10 bg-slate-900/80 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.15)]">
          <div className="grid gap-4 text-sm text-slate-300">
            <div className="rounded-3xl bg-slate-950/90 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Live Revenue</p>
              <p className="mt-2 text-2xl font-semibold text-white">₹ 68.4 Cr</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Favorites</p>
              <p className="mt-2 text-2xl font-semibold text-white">128</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Tour requests</p>
              <p className="mt-2 text-2xl font-semibold text-white">42</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
