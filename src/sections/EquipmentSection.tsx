import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

const EQUIPMENT = [
  { id: 1, name: 'Mobile Cranes', capacity: 'Up to 500T', range: '60m Boom', category: 'CRANE', color: '#1a56ff', emoji: '🏗️', desc: 'All-terrain and rough-terrain mobile cranes for versatile lifting operations across any site.' },
  { id: 2, name: 'Truck Mounted Cranes', capacity: 'Up to 200T', range: '45m Reach', category: 'CRANE', color: '#00d4ff', emoji: '🚛', desc: 'High-mobility truck-mounted cranes for rapid deployment and urban construction projects.' },
  { id: 3, name: 'Boom Lifts', capacity: '500 kg', range: '60m Height', category: 'AERIAL', color: '#1a56ff', emoji: '🦺', desc: 'Articulated and telescopic boom lifts for safe elevated access in complex environments.' },
  { id: 4, name: 'Scissor Lifts', capacity: '1000 kg', range: '20m Height', category: 'AERIAL', color: '#00d4ff', emoji: '⬆️', desc: 'Electric and diesel scissor lifts for stable elevated work platforms on any surface.' },
  { id: 5, name: 'Forklifts', capacity: 'Up to 25T', range: '10m Lift', category: 'MATERIAL', color: '#1a56ff', emoji: '🔧', desc: 'Heavy-duty forklifts for warehouse, port, and industrial material handling operations.' },
  { id: 6, name: 'Tower Cranes', capacity: 'Up to 20T', range: '80m Jib', category: 'CRANE', color: '#00d4ff', emoji: '🗼', desc: 'Self-erecting and top-slewing tower cranes for high-rise and large-scale construction.' },
];

export default function EquipmentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<typeof EQUIPMENT[0] | null>(null);

  useEffect(() => {
    gsap.fromTo('.eq-card', { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative" style={{ background: 'linear-gradient(180deg, #020817 0%, #060f2a 50%, #020817 100%)' }}>
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
            Equipment Fleet
          </span>
          <h2 className="font-display font-bold text-white mt-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            World-Class <span className="text-gradient-blue">Equipment</span>
          </h2>
          <p className="text-metal mt-4 max-w-xl mx-auto">Premium fleet of cranes, lifts, and heavy equipment — maintained to the highest safety standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EQUIPMENT.map((eq) => (
            <div
              key={eq.id}
              className="eq-card opacity-0 glass neon-border rounded-xl overflow-hidden cursor-pointer group hover:shadow-card-hover transition-all duration-500"
              onClick={() => setSelected(eq)}
            >
              {/* Card visual */}
              <div className="relative h-48 flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(circle at 50% 50%, ${eq.color}22 0%, transparent 70%)` }}>
                <div className="text-8xl group-hover:scale-110 transition-transform duration-500 animate-float">{eq.emoji}</div>
                <div className="absolute top-4 right-4">
                  <span className="font-mono-tech text-[9px] tracking-widest px-2 py-1 rounded border"
                    style={{ color: eq.color, borderColor: `${eq.color}40`, background: `${eq.color}10` }}>
                    {eq.category}
                  </span>
                </div>
                {/* Spotlight */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 50%, ${eq.color}15 0%, transparent 60%)` }} />
              </div>

              <div className="p-6">
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-gradient-blue transition-all">{eq.name}</h3>
                <div className="flex gap-4 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-neon" />
                    <span className="font-mono-tech text-xs text-metal">{eq.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-royal" />
                    <span className="font-mono-tech text-xs text-metal">{eq.range}</span>
                  </div>
                </div>
                <p className="text-metal text-sm leading-relaxed line-clamp-2">{eq.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: eq.color }}>
                  <span>View Details</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(2,8,23,0.9)', backdropFilter: 'blur(20px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="glass-strong neon-border rounded-2xl p-10 max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-7xl mb-6 text-center">{selected.emoji}</div>
              <div className="text-center mb-6">
                <span className="font-mono-tech text-xs tracking-widest px-3 py-1 rounded border mb-3 inline-block"
                  style={{ color: selected.color, borderColor: `${selected.color}40` }}>
                  {selected.category}
                </span>
                <h3 className="font-display font-bold text-3xl text-white mt-2">{selected.name}</h3>
              </div>
              <div className="flex justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="font-orbitron font-bold text-xl" style={{ color: selected.color }}>{selected.capacity}</div>
                  <div className="font-mono-tech text-xs text-metal mt-1">CAPACITY</div>
                </div>
                <div className="w-px bg-white/10" />
                <div className="text-center">
                  <div className="font-orbitron font-bold text-xl" style={{ color: selected.color }}>{selected.range}</div>
                  <div className="font-mono-tech text-xs text-metal mt-1">REACH</div>
                </div>
              </div>
              <p className="text-metal text-center leading-relaxed mb-8">{selected.desc}</p>
              <div className="flex gap-3">
                <button className="btn-primary rounded flex-1 text-white text-xs">Request Quote</button>
                <button className="btn-outline rounded flex-1 text-white text-xs" onClick={() => setSelected(null)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
