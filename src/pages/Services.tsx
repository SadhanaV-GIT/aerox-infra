import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const SERVICES = [
  { icon: '🏗️', title: 'Crane Rental', desc: 'Mobile cranes (up to 500T), tower cranes, crawler cranes with DGMS-certified operators and full safety compliance.', features: ['Mobile Cranes up to 500T', 'Tower Cranes up to 20T', 'Crawler Cranes', 'Certified Operators', '24/7 Support'] },
  { icon: '🦺', title: 'Boom Lifts', desc: 'Articulated and telescopic boom lifts for elevated access up to 60m in electric and diesel variants.', features: ['Up to 60m Working Height', 'Articulated & Telescopic', 'Electric & Diesel', 'Rough Terrain Models', 'Operator Training'] },
  { icon: '⬆️', title: 'Scissor Lifts', desc: 'Electric and diesel scissor lifts for stable elevated work platforms in narrow and wide deck configurations.', features: ['Up to 20m Height', 'Electric & Diesel', 'Narrow Aisle Models', '1000 kg Capacity', 'Indoor/Outdoor Use'] },
  { icon: '🔩', title: 'Industrial Lifting', desc: 'Precision rigging, heavy haul transport, plant turnaround support, and complex multi-crane lifts.', features: ['Precision Rigging', 'Multi-Crane Lifts', 'Plant Turnaround', 'Heavy Haul Transport', 'Lift Planning'] },
  { icon: '🚛', title: 'Heavy Equipment Rental', desc: 'Full fleet of excavators, forklifts, telehandlers, and compactors for all project requirements.', features: ['Excavators', 'Forklifts up to 25T', 'Telehandlers', 'Compactors', 'Graders'] },
  { icon: '🏢', title: 'Infrastructure Support', desc: 'End-to-end project support including logistics planning, equipment mobilization, and safety compliance.', features: ['Project Planning', 'Logistics Management', 'Safety Compliance', 'Site Management', 'Documentation'] },
];

const PROCESS = [
  { step: '01', title: 'Inquiry',    desc: 'Submit your project requirements via our form or call us directly.' },
  { step: '02', title: 'Assessment', desc: 'Our engineers assess your site and lifting requirements within 2 hours.' },
  { step: '03', title: 'Proposal',   desc: 'Receive a detailed lift plan, equipment recommendation, and quote.' },
  { step: '04', title: 'Deployment', desc: 'Equipment and certified operators deployed to your site within 24 hours.' },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Services() {
  useEffect(() => {
    gsap.fromTo('.svc-card', { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.svc-grid', start: 'top 75%' },
    });
    gsap.fromTo('.process-step', { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.process-section', start: 'top 75%' },
    });
  }, []);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Our Services" title="Complete Industrial" highlight="Lifting Solutions"
        subtitle="From crane rental to full infrastructure support — precision at every height." />

      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="svc-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className="svc-card opacity-0 bg-white rounded-2xl p-8 group transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                style={cardStyle}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 45px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-3 group-hover:text-red-600 transition-colors">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                <ul className="flex flex-col gap-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#e8192c' }} />{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process-section py-24 relative" style={{ background: '#f8f9fb' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-tag mb-4 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
              How It Works
            </span>
            <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Simple <span style={{ color: '#e8192c' }}>4-Step Process</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <div key={p.step} className="process-step opacity-0 relative">
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px z-0"
                    style={{ background: 'linear-gradient(90deg, rgba(232,25,44,0.3), transparent)' }} />
                )}
                <div className="bg-white rounded-xl p-6 text-center relative z-10" style={cardStyle}>
                  <div className="font-orbitron font-black text-3xl mb-3" style={{ color: '#e8192c' }}>{p.step}</div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm">{p.desc}</p>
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
