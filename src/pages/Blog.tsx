import { motion } from 'framer-motion';

const posts = [
  { title: 'Luxury real estate trends for 2026', excerpt: 'Explore how premium design, wellness amenities and tech-enabled living are shaping tomorrow’s top residences.' },
  { title: 'Why location matters in luxury investment', excerpt: 'Discover the role of address, neighborhood prestige, and infrastructure in premium property value.' },
  { title: 'How to choose a premium villa', excerpt: 'Guidance on finishes, community amenities, and lifestyle compatibility for elite buyers.' },
];

export default function Blog() {
  return (
    <section className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }} className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Blog</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Insights for premium property seekers.</h1>
        <p className="mt-5 max-w-2xl text-slate-300">Read curated articles on luxury living, investment strategy, and signature architectural design.</p>
      </motion.div>
      <div className="grid gap-6 lg:grid-cols-3">
        {posts.map((post, index) => (
          <motion.article key={post.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
            <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mt-4 text-slate-300">{post.excerpt}</p>
            <button className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
              Read more
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
