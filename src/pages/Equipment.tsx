import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const CATEGORIES = ['All', 'Cranes', 'Aerial Lifts', 'Material Handling'];

const FLEET = [
  { name: 'All-Terrain Mobile Crane', cat: 'Cranes',           capacity: '500T',   height: '80m',  emoji: '🏗️', specs: ['500T Lifting Capacity', '80m Boom Length', 'All-Terrain Mobility', 'DGMS Certified', 'GPS Tracking'] },
  { name: 'Truck Mounted Crane',      cat: 'Cranes',           capacity: '200T',   height: '45m',  emoji: '🚛', specs: ['200T Capacity', '45m Reach', 'Rapid Deployment', 'Urban Friendly', 'Hydraulic Outriggers'] },
  { name: 'Tower Crane',              cat: 'Cranes',           capacity: '20T',    height: '80m',  emoji: '🗼', specs: ['20T Hook Load', '80m Jib Length', 'Self-Erecting', 'Remote Control', 'Wind Monitoring'] },
  { name: 'Crawler Crane',            cat: 'Cranes',           capacity: '300T',   height: '100m', emoji: '⚙️', specs: ['300T Capacity', '100m Boom', 'Rough Terrain', 'Lattice Boom', 'Superlift Option'] },
  { name: 'Articulated Boom Lift',    cat: 'Aerial Lifts',     capacity: '500kg',  height: '60m',  emoji: '🦺', specs: ['60m Working Height', '500kg Platform', 'Articulated Jib', 'Diesel/Electric', '360° Rotation'] },
  { name: 'Telescopic Boom Lift',     cat: 'Aerial Lifts',     capacity: '500kg',  height: '50m',  emoji: '📡', specs: ['50m Height', '500kg Capacity', 'Telescopic Boom', 'Rough Terrain', 'Jib Extension'] },
  { name: 'Electric Scissor Lift',    cat: 'Aerial Lifts',     capacity: '1000kg', height: '20m',  emoji: '⬆️', specs: ['20m Height', '1000kg Capacity', 'Zero Emission', 'Narrow Aisle', 'Indoor Use'] },
  { name: 'Rough Terrain Scissor',    cat: 'Aerial Lifts',     capacity: '1000kg', height: '18m',  emoji: '🔧', specs: ['18m Height', '1000kg Capacity', 'Outdoor Use', '4WD Drive', 'Oscillating Axle'] },
  { name: 'Heavy Forklift',           cat: 'Material Handling', capacity: '25T',   height: '10m',  emoji: '🏭', specs: ['25T Capacity', '10m Lift Height', 'Diesel Powered', 'Side Shift', 'Rotating Forks'] },
  { name: 'Telehandler',              cat: 'Material Handling', capacity: '6T',    height: '20m',  emoji: '📦', specs: ['6T Capacity', '20m Reach', 'Telescopic Boom', '4WD/4WS', 'Multiple Attachments'] },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Equipment() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? FLEET : FLEET.filter((e) => e.cat === filter);

  useEffect(() => {
    gsap.fromTo('.eq-item', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.eq-grid', start: 'top 75%' },
    });
  }, [filter]);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Equipment Fleet" title="World-Class" highlight="Equipment"
        subtitle="200+ machines maintained to the highest safety and performance standards." />

      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className="px-6 py-2.5 rounded-lg font-display font-semibold text-sm tracking-wide transition-all duration-300"
                style={filter === cat
                  ? { background: '#e8192c', color: '#fff', boxShadow: '0 4px 16px rgba(232,25,44,0.35)' }
                  : { background: '#fff', color: '#374151', border: '1px solid rgba(0,0,0,0.10)' }}
                onMouseEnter={(e) => { if (filter !== cat) (e.currentTarget as HTMLButtonElement).style.borderColor = '#e8192c'; }}
                onMouseLeave={(e) => { if (filter !== cat) (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,0,0,0.10)'; }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="eq-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence>
              {filtered.map((eq) => (
                <motion.div key={eq.name} layout
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
                  className="eq-item bg-white rounded-xl overflow-hidden group transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                  style={cardStyle}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 45px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                  <div className="h-36 flex items-center justify-center relative"
                    style={{ background: 'linear-gradient(135deg, rgba(232,25,44,0.05) 0%, #f8f9fb 100%)' }}>
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-500">{eq.emoji}</div>
                    <span className="absolute top-3 right-3 font-mono-tech text-[9px] tracking-widest px-2 py-0.5 rounded"
                      style={{ background: '#e8192c', color: '#fff' }}>{eq.cat.toUpperCase()}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-gray-900 mb-2 text-sm group-hover:text-red-600 transition-colors">{eq.name}</h3>
                    <div className="flex gap-3 mb-3">
                      <span className="font-mono-tech text-xs text-gray-400">{eq.capacity}</span>
                      <span className="font-mono-tech text-xs text-gray-300">|</span>
                      <span className="font-mono-tech text-xs text-gray-400">{eq.height}</span>
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {eq.specs.slice(0, 3).map((s) => (
                        <li key={s} className="flex items-center gap-1.5 text-xs text-gray-500">
                          <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#e8192c' }} />{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
