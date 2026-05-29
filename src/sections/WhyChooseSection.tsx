import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FEATURES = [
  { icon: '🎓', title: 'Certified Operators',  desc: 'All operators are DGMS certified with 5+ years of hands-on experience.' },
  { icon: '🕐', title: '24/7 Support',          desc: 'Round-the-clock technical support and emergency response team.' },
  { icon: '🇮🇳', title: 'PAN India Service',   desc: 'Operations across 50+ cities with rapid deployment capability.' },
  { icon: '🔬', title: 'Advanced Equipment',   desc: 'Latest generation machinery with IoT monitoring and telematics.' },
  { icon: '🛡️', title: 'Safety Standards',     desc: 'ISO 9001 certified with zero-compromise safety protocols.' },
  { icon: '⚡', title: 'Fast Deployment',       desc: 'Equipment on-site within 24 hours anywhere in India.' },
];

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.why-card', { opacity: 0, x: -28 }, {
      opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
    gsap.fromTo('.why-heading', { opacity: 0, y: 36 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,25,44,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="why-heading opacity-0 text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Why AeroX Infra
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            The AeroX <span style={{ color: '#e8192c' }}>Advantage</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">Six pillars that make us India's most trusted industrial lifting partner.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="why-card opacity-0 group relative bg-white rounded-2xl p-7 hover:shadow-[0_20px_60px_rgba(232,25,44,0.12)] transition-all duration-500 hover:-translate-y-1" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(232,25,44,0.10)', border: '1px solid rgba(232,25,44,0.22)' }}>
                  {f.icon}
                </div>
                <div className="font-mono-tech text-xs tracking-widest" style={{ color: 'rgba(232,25,44,0.4)' }}>0{i + 1}</div>
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900 mb-2 group-hover:text-red-600 transition-colors">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              <div className="absolute bottom-0 left-0 right-0 h-px rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
