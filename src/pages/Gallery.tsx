import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';

const GALLERY_ITEMS = [
  { id: 1,  emoji: '🏗️', title: 'Tower Crane Operation',  category: 'Cranes',    tall: true  },
  { id: 2,  emoji: '🦺', title: 'Boom Lift at Height',    category: 'Aerial',    tall: false },
  { id: 3,  emoji: '🚛', title: 'Truck Crane Deployment', category: 'Cranes',    tall: false },
  { id: 4,  emoji: '⚙️', title: 'Industrial Rigging',     category: 'Lifting',   tall: true  },
  { id: 5,  emoji: '🏭', title: 'Plant Installation',     category: 'Industrial',tall: false },
  { id: 6,  emoji: '🌆', title: 'Urban Construction',     category: 'Projects',  tall: false },
  { id: 7,  emoji: '⬆️', title: 'Scissor Lift Work',      category: 'Aerial',    tall: true  },
  { id: 8,  emoji: '🛢️', title: 'Refinery Lifting',       category: 'Oil & Gas', tall: false },
  { id: 9,  emoji: '🗼', title: 'Tower Crane Assembly',   category: 'Cranes',    tall: false },
  { id: 10, emoji: '🔩', title: 'Precision Rigging',      category: 'Lifting',   tall: true  },
  { id: 11, emoji: '🚢', title: 'Port Operations',        category: 'Marine',    tall: false },
  { id: 12, emoji: '⚡', title: 'Wind Turbine Install',   category: 'Energy',    tall: false },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Gallery() {
  const [selected, setSelected] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Gallery" title="Project" highlight="Gallery"
        subtitle="Visual showcase of our landmark projects and equipment in action." />

      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {GALLERY_ITEMS.map((item) => (
              <motion.div key={item.id}
                className={`break-inside-avoid bg-white rounded-xl overflow-hidden cursor-pointer group transition-all duration-500 ${item.tall ? 'h-64' : 'h-44'}`}
                style={cardStyle} whileHover={{ scale: 1.02 }}
                onClick={() => setSelected(item)}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="w-full h-full flex flex-col items-center justify-center relative"
                  style={{ background: 'linear-gradient(135deg, rgba(232,25,44,0.04) 0%, #f8f9fb 100%)' }}>
                  <div className="text-5xl group-hover:scale-125 transition-transform duration-500">{item.emoji}</div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4"
                    style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(232,25,44,0.08) 100%)' }}>
                    <div>
                      <div className="font-display font-semibold text-gray-900 text-sm">{item.title}</div>
                      <div className="font-mono-tech text-xs" style={{ color: '#e8192c' }}>{item.category}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)' }}
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }}
              className="bg-white rounded-2xl p-12 max-w-sm w-full text-center"
              style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }}
              onClick={(e) => e.stopPropagation()}>
              <div className="text-8xl mb-6">{selected.emoji}</div>
              <span className="font-mono-tech text-xs px-3 py-1 rounded mb-3 inline-block"
                style={{ background: 'rgba(232,25,44,0.08)', color: '#e8192c', border: '1px solid rgba(232,25,44,0.2)' }}>
                {selected.category}
              </span>
              <h3 className="font-display font-bold text-2xl text-gray-900 mt-2 mb-6">{selected.title}</h3>
              <button className="w-full py-3 rounded-lg font-display font-semibold text-sm tracking-wider uppercase text-white transition-all duration-300"
                style={{ background: '#e8192c' }}
                onClick={() => setSelected(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
