import { motion } from 'framer-motion';

interface PropertyCardProps {
  title: string;
  location: string;
  type: string;
  bhk: string;
  budget: string;
  image: string;
}

export default function PropertyCard({ title, location, type, bhk, budget, image }: PropertyCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_30px_60px_rgba(0,0,0,0.15)]"
    >
      <img src={image} alt={title} className="h-64 w-full object-cover" />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{type}</span>
          <span>{bhk}</span>
        </div>
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="text-sm leading-7 text-slate-400">{location}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white">{budget}</span>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500">
            Save
          </button>
        </div>
      </div>
    </motion.article>
  );
}
