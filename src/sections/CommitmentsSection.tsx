import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const COMMITMENTS = [
  { icon: '🛡️', title: 'Safety',             desc: 'Zero-accident culture with rigorous safety audits and certified protocols on every site.' },
  { icon: '⏱️', title: 'On-Time Delivery',   desc: 'Equipment mobilized within 24 hours. We never miss a project deadline.' },
  { icon: '🔧', title: 'Machine Availability', desc: '99.5% fleet uptime guaranteed with preventive maintenance and 24/7 breakdown support.' },
  { icon: '🎓', title: 'Expertise',           desc: 'DGMS-certified operators with 5+ years of hands-on experience on complex lifts.' },
  { icon: '📡', title: 'Uptime',              desc: 'IoT-monitored fleet ensures real-time diagnostics and zero unplanned downtime.' },
];

export default function CommitmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.commit-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
    gsap.fromTo('.commit-heading', { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Real background image */}
      <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&h=700&fit=crop&q=75"
        alt="Industrial background" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'rgba(15,5,8,0.88)' }} />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="commit-heading opacity-0 text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Our Commitments
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Promises We <span style={{ color: '#e8192c' }}>Keep</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">Every project. Every time. No exceptions.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {COMMITMENTS.map((c) => (
            <div key={c.title} className="commit-card opacity-0 group relative rounded-2xl p-6 text-center cursor-pointer transition-all duration-400 hover:-translate-y-2 bg-white"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.border = '1px solid rgba(232,25,44,0.25)';
                el.style.boxShadow = '0 12px 40px rgba(232,25,44,0.12)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.border = '1px solid rgba(0,0,0,0.06)';
                el.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
              }}>
              {/* Red circular icon */}
              <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 animate-pulse-red"
                style={{ background: 'linear-gradient(135deg, rgba(232,25,44,0.2), rgba(232,25,44,0.08))', border: '2px solid rgba(232,25,44,0.35)' }}>
                {c.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-base mb-2 group-hover:text-red-600 transition-colors">{c.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
