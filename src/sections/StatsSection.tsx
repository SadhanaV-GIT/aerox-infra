import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STATS = [
  { value: 500, suffix: '+', label: 'Projects Completed', icon: '🏗️' },
  { value: 350, suffix: '+', label: 'Happy Clients',      icon: '🤝' },
  { value: 200, suffix: '+', label: 'Machines Deployed',  icon: '⚙️' },
  { value: 15,  suffix: '+', label: 'Years Experience',   icon: '🏆' },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const numRefs    = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    STATS.forEach((stat, i) => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value, duration: 2.2, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        onUpdate: () => { if (numRefs.current[i]) numRefs.current[i].textContent = Math.round(obj.val).toString(); },
      });
    });
    gsap.fromTo('.stat-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.14, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden" style={{ background: '#f8f9fb' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="stat-card opacity-0 bg-white rounded-2xl p-8 text-center group hover:shadow-[0_20px_60px_rgba(232,25,44,0.12)] transition-all duration-500 hover:-translate-y-1" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div className="text-3xl mb-4">{stat.icon}</div>
              <div className="font-orbitron font-black mb-1" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#e8192c', textShadow: '0 0 20px rgba(232,25,44,0.5)' }}>
                <span ref={(el) => { if (el) numRefs.current[i] = el; }}>0</span>
                <span>{stat.suffix}</span>
              </div>
              <div className="font-mono-tech text-xs text-gray-400 tracking-wider">{stat.label}</div>
              <div className="mt-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
