import { motion } from 'framer-motion';

const galleryImages = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1200&q=80',
];

export default function GallerySection() {
  return (
    <section className="mt-16">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Luxury Gallery</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Spaces designed for elevated lifestyles.</h2>
        </div>
        <button className="rounded-full border border-white/15 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500">
          View full gallery
        </button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {galleryImages.map((src, index) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80"
          >
            <img src={src} alt={`Gallery ${index + 1}`} className="h-72 w-full object-cover transition duration-500 hover:scale-105" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
