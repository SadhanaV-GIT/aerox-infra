import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const INDUSTRIES = [
  {
    img: 'Energy.jpg',
    name: 'Energy (Oil & Gas)',
    desc: 'Refinery construction, pipeline installation, and offshore platform lifting.',
    projects: '80+',
  },
  {
    img: 'Airports.jpg',
    name: 'Aviation & Airports',
    desc: 'Runway maintenance, terminal construction, and boom lift operations.',
    projects: '40+',
  },
  {
    img: 'Industrial1.jpg',
    name: 'Industrial Solutions',
    desc: 'Scissor lifts, warehouse operations, and plant installation services.',
    projects: '90+',
  },
  {
    img: 'Construction.jpg',
    name: 'Construction',
    desc: 'High-rise buildings, bridges, and mega infrastructure projects.',
    projects: '150+',
  },
];

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.ind-item', { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.65, stagger: 0.13, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-mono tracking-widest uppercase rounded mb-4"
            style={{ color: '#e8192c', background: 'rgba(232,25,44,0.08)', border: '1px solid rgba(232,25,44,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Industries We Serve
          </span>
          <h2 className="font-display font-black text-gray-900 mt-3" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Industries We <span style={{ color: '#e8192c' }}>Proudly Serve</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">
            Specialized lifting solutions for India's most demanding industrial sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name}
              className="ind-item opacity-0 group relative bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-2"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.06)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 50px rgba(232,25,44,0.2), 0 0 0 1px rgba(232,25,44,0.18)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'; }}>

              {/* Real image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ind.img}
                  alt={ind.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.45) 100%)' }} />
                {/* Hover red overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(232,25,44,0.25) 100%)' }} />
                {/* Project count badge */}
                <div className="absolute top-3 right-3 font-orbitron font-black text-sm px-2.5 py-1 rounded-lg"
                  style={{ background: '#e8192c', color: '#fff', boxShadow: '0 2px 10px rgba(232,25,44,0.5)' }}>
                  {ind.projects}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="h-0.5 w-8 rounded-full mb-3 transition-all duration-400 group-hover:w-full"
                  style={{ background: '#e8192c' }} />
                <h3 className="font-display font-bold text-gray-900 text-base mb-2 group-hover:text-red-600 transition-colors">{ind.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{ind.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: '#e8192c' }}>
                  <span>Explore</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
