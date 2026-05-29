import { motion } from 'framer-motion';

export default function Register() {
  return (
    <section className="mx-auto max-w-3xl rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}>
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Register</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Create your premium account.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Register to save favorites, compare properties, and receive exclusive launch invites.</p>
      </motion.div>
      <form className="mt-10 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm text-slate-300">
          First name
          <input type="text" placeholder="First name" className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-3 text-white outline-none focus:border-blue-500" />
        </label>
        <label className="block text-sm text-slate-300">
          Last name
          <input type="text" placeholder="Last name" className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-3 text-white outline-none focus:border-blue-500" />
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          Email
          <input type="email" placeholder="name@domain.com" className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-3 text-white outline-none focus:border-blue-500" />
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          Password
          <input type="password" placeholder="********" className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-3 text-white outline-none focus:border-blue-500" />
        </label>
        <button type="submit" className="sm:col-span-2 inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
          Create account
        </button>
      </form>
    </section>
  );
}
