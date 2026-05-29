import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const INDUSTRIES = [
  { icon: '🏗️', name: 'Construction',     desc: 'High-rise buildings, bridges, flyovers, and mega infrastructure projects across India.', projects: '150+', equipment: 'Tower Cranes, Mobile Cranes, Boom Lifts' },
  { icon: '🛢️', name: 'Oil & Gas',        desc: 'Refinery construction, pipeline installation, and offshore platform lifting operations.', projects: '80+',  equipment: 'Heavy Cranes, Specialized Rigging' },
  { icon: '⚡', name: 'Energy & Utilities', desc: 'Wind turbine installation, solar plant construction, and power plant equipment erection.', projects: '60+',  equipment: 'Crawler Cranes, Boom Lifts' },
  { icon: '🏭', name: 'Manufacturing',     desc: 'Plant installation, equipment relocation, maintenance shutdowns, and factory construction.', projects: '90+',  equipment: 'Mobile Cranes, Forklifts, Telehandlers' },
  { icon: '📦', name: 'Warehousing',       desc: 'Logistics hub construction, racking installation, and material handling solutions.', projects: '70+',  equipment: 'Forklifts, Scissor Lifts, Telehandlers' },
  { icon: '🌆', name: 'Smart Cities',      desc: 'Urban infrastructure, metro rail, smart city projects, and municipal construction.', projects: '40+',  equipment: 'Tower Cranes, Truck Cranes, Boom Lifts' },
  { icon: '🛣️', name: 'Infrastructure',   desc: 'National highways, expressways, tunnels, and civil engineering mega projects.', projects: '100+', equipment: 'All-Terrain Cranes, Heavy Equipment' },
  { icon: '🚢', name: 'Ports & Marine',    desc: 'Port construction, ship repair, jetty installation, and marine lifting operations.', projects: '30+',  equipment: 'Crawler Cranes, Marine Cranes' },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Industries() {
  useEffect(() => {
    gsap.fromTo('.ind-detail-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.ind-grid', start: 'top 75%' },
    });
  }, []);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Industries" title="Powering Every" highlight="Industry"
        subtitle="Specialized lifting solutions for India's most demanding industrial sectors." />
      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="ind-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="ind-detail-card opacity-0 bg-white rounded-xl p-8 group transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                style={cardStyle}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 45px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="flex items-start gap-5">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">{ind.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-xl text-gray-900 group-hover:text-red-600 transition-colors">{ind.name}</h3>
                      <span className="font-orbitron font-black text-sm" style={{ color: '#e8192c' }}>{ind.projects}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-3">{ind.desc}</p>
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full" style={{ background: '#e8192c' }} />
                      <span className="font-mono-tech text-xs text-gray-400">{ind.equipment}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </main>
  );
}
