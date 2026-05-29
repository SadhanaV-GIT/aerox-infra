import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const EXPERTISE = [
  { icon: '🛡️', title: 'Safety First',          desc: 'Zero-compromise safety protocols with ISO 9001:2015 certification and DGMS-certified operators on every project.' },
  { icon: '🌱', title: 'Sustainability',         desc: 'Eco-conscious operations with electric equipment options and carbon-neutral logistics planning.' },
  { icon: '📡', title: 'Digital Solutions',      desc: 'IoT-enabled fleet monitoring, real-time telematics, and digital lift planning for maximum efficiency.' },
  { icon: '⚙️', title: 'Industrial Innovation', desc: 'Cutting-edge equipment with the latest hydraulic and mechanical technology for complex lifting challenges.' },
];

export default function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.exp-card', { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.65, stagger: 0.13, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(232,25,44,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Our Expertise
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            What Sets Us <span style={{ color: '#e8192c' }}>Apart</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">Four pillars that define the AeroX Infra difference.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {EXPERTISE.map((e, i) => (
            <div key={e.title} className="exp-card opacity-0 group relative bg-white rounded-2xl p-7 cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(232,25,44,0.15)]" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}>
              {/* Red corner accent */}
              <div className="absolute top-0 right-0 w-10 h-10 rounded-tr-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(225deg, rgba(232,25,44,0.6) 0%, transparent 60%)' }} />
              </div>
              {/* Number */}
              <div className="font-mono-tech text-xs mb-4 tracking-widest" style={{ color: 'rgba(232,25,44,0.35)' }}>0{i + 1}</div>
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: 'rgba(232,25,44,0.10)', border: '1px solid rgba(232,25,44,0.22)' }}>
                {e.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-lg mb-3 group-hover:text-red-600 transition-colors">{e.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{e.desc}</p>
              {/* Bottom glow line */}
              <div className="absolute bottom-0 left-0 right-0 h-px rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
