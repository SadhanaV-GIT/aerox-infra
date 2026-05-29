import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const PRODUCTS = [
  {
    img: 'scissor lift.jpg',
    name: 'Scissor Lifts',
    desc: 'Electric & diesel platforms up to 20m height for indoor/outdoor use.',
    tag: 'PLATFORM',
  },
  {
    img: 'boom lift.jpg',
    name: 'Boom Lifts',
    desc: 'Articulated & telescopic boom lifts reaching 60m working height.',
    tag: 'AERIAL',
  },
  {
    img: 'Spider Lifts.jpg',
    name: 'Spider Lifts',
    desc: 'Compact tracked spider lifts for confined & sensitive environments.',
    tag: 'COMPACT',
  },
  {
    img: 'Truck Mounted Cranes.jpg',
    name: 'Truck Mounted Cranes',
    desc: 'High-mobility truck-mounted cranes for rapid urban deployment.',
    tag: 'CRANE',
  },
];
export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.prod-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
    gsap.fromTo('.prod-heading', { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="prod-heading opacity-0 text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-mono tracking-widest uppercase rounded mb-4"
            style={{ color: '#e8192c', background: 'rgba(232,25,44,0.08)', border: '1px solid rgba(232,25,44,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Our Equipment
          </span>
          <h2 className="font-display font-black text-gray-900 mt-3" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Sales & Rental <span style={{ color: '#e8192c' }}>Products</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm leading-relaxed">
            Premium industrial equipment fleet maintained to the highest safety and performance standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.name}
              className="prod-card opacity-0 group bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-2"
              style={{ boxShadow: '0 2px 20px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 45px rgba(232,25,44,0.18), 0 0 0 1px rgba(232,25,44,0.15)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 20px rgba(0,0,0,0.07)'; }}>

              {/* Real image */}
              <div className="relative h-48 overflow-hidden">
                <img src={p.img} alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  loading="lazy" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.35) 100%)' }} />
                {/* Tag badge */}
                <span className="absolute top-3 left-3 font-mono-tech text-[9px] tracking-widest px-2 py-1 rounded"
                  style={{ background: '#e8192c', color: '#fff' }}>
                  {p.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="h-0.5 w-0 group-hover:w-10 mb-3 rounded-full transition-all duration-400"
                  style={{ background: '#e8192c' }} />
                <h3 className="font-display font-bold text-gray-900 text-base mb-2 group-hover:text-red-600 transition-colors">{p.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: '#e8192c' }}>
                  <span>Learn More</span>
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
