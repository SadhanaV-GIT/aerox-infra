import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const PROJECTS = [
  { title: 'Mumbai Coastal Road Project',  client: 'MCGM',               location: 'Mumbai, Maharashtra',    year: '2024', value: '₹12,000 Cr', equipment: 'Tower Cranes, Mobile Cranes',    category: 'Infrastructure', emoji: '🌊', desc: "Supplied 8 tower cranes and 4 mobile cranes for the 29.2 km coastal road project, one of India's largest urban infrastructure projects." },
  { title: 'Adani Mundra Port Expansion',  client: 'Adani Ports',         location: 'Mundra, Gujarat',        year: '2023', value: '₹5,000 Cr',  equipment: 'Crawler Cranes, Marine Equipment', category: 'Ports',          emoji: '🚢', desc: "Provided specialized marine lifting solutions and crawler cranes for the expansion of India's largest commercial port." },
  { title: 'NTPC Vindhyachal Power Plant', client: 'NTPC',                location: 'Singrauli, MP',          year: '2023', value: '₹8,500 Cr',  equipment: 'Heavy Cranes, Boom Lifts',       category: 'Energy',         emoji: '⚡', desc: 'Executed complex turbine and boiler erection using 500T crawler cranes for the 500MW power plant expansion.' },
  { title: 'Delhi-Mumbai Expressway',      client: 'NHAI',                location: 'Multiple States',        year: '2024', value: '₹98,000 Cr', equipment: 'All-Terrain Cranes, Fleet',      category: 'Highway',        emoji: '🛣️', desc: "Deployed 25+ cranes and 50+ equipment units across multiple packages of India's longest expressway project." },
  { title: 'Reliance Jamnagar Refinery',   client: 'Reliance Industries', location: 'Jamnagar, Gujarat',      year: '2022', value: '₹75,000 Cr', equipment: 'Specialized Heavy Lift',         category: 'Oil & Gas',      emoji: '🛢️', desc: 'Performed critical heavy lifts including 1200T reactor installation using tandem crane operations.' },
  { title: 'L&T Hyderabad Metro',          client: 'L&T Construction',    location: 'Hyderabad, Telangana',   year: '2023', value: '₹14,000 Cr', equipment: 'Tower Cranes, Truck Cranes',     category: 'Metro Rail',     emoji: '🚇', desc: 'Provided 12 tower cranes and 8 truck-mounted cranes for the Phase 2 metro rail expansion project.' },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Projects() {
  useEffect(() => {
    gsap.fromTo('.proj-card', { opacity: 0, y: 60 }, {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.proj-grid', start: 'top 75%' },
    });
  }, []);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Our Projects" title="Landmark" highlight="Projects"
        subtitle="500+ completed projects across India's most iconic infrastructure developments." />

      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="proj-grid grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <motion.div key={p.title} className="proj-card opacity-0 bg-white rounded-xl overflow-hidden group transition-all duration-500 cursor-pointer"
                style={cardStyle} whileHover={{ y: -4 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 45px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="h-40 relative flex items-center justify-center overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(232,25,44,0.05) 0%, #f8f9fb 100%)' }}>
                  <div className="text-7xl group-hover:scale-110 transition-transform duration-500">{p.emoji}</div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="font-mono-tech text-[9px] tracking-widest px-2 py-1 rounded"
                      style={{ background: '#e8192c', color: '#fff' }}>{p.category}</span>
                    <span className="font-mono-tech text-[9px] tracking-widest text-gray-500 border border-gray-200 bg-white px-2 py-1 rounded">{p.year}</span>
                  </div>
                  <div className="absolute top-4 right-4 font-orbitron font-black text-sm" style={{ color: '#e8192c' }}>{p.value}</div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1 group-hover:text-red-600 transition-colors">{p.title}</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono-tech text-xs" style={{ color: '#e8192c' }}>{p.client}</span>
                    <span className="text-gray-300">•</span>
                    <span className="font-mono-tech text-xs text-gray-400">{p.location}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full" style={{ background: '#e8192c' }} />
                    <span className="font-mono-tech text-xs text-gray-400">{p.equipment}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
