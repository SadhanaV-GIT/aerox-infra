import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SERVICES = [
  {
    img: 'Crane Rental.jpg',
    title: 'Crane Rental',
    desc: 'Mobile, tower, and crawler cranes for all project scales with certified operators.',
    tag: 'HEAVY LIFT',
  },
  {
    img: 'boom lift.jpg',
    title: 'Boom Lifts',
    desc: 'Articulated and telescopic boom lifts for elevated access up to 60m height.',
    tag: 'AERIAL',
  },
  {
    img: 'Scissor lift.jpg',
    title: 'Scissor Lifts',
    desc: 'Electric and diesel scissor lifts for indoor and outdoor elevated work platforms.',
    tag: 'PLATFORM',
  },
  {
    img: 'Industrial.jpg',
    title: 'Industrial Lifting',
    desc: 'Precision rigging, heavy haul, and specialized industrial lifting solutions.',
    tag: 'PRECISION',
  },
  {
    img: 'Heavy Equipment.jpg',
    title: 'Heavy Equipment',
    desc: 'Full fleet of excavators, forklifts, and material handling equipment on rent.',
    tag: 'FLEET',
  },
  {
    img: 'Industrial.jpg',
    title: 'Infrastructure Support',
    desc: 'End-to-end infrastructure project support with logistics and safety management.',
    tag: 'SUPPORT',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef   = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current, { opacity: 0, y: 55, scale: 0.96 }, {
      opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.11, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>, el: HTMLDivElement) => {
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 14;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -14;
    gsap.to(el, { rotateX: y, rotateY: x, duration: 0.3, ease: 'power2.out', transformPerspective: 900 });
  };
  const onLeave = (el: HTMLDivElement) => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: '#f8f9fb' }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Our Services
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Complete <span style={{ color: '#e8192c' }}>Lifting Solutions</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">From crane rental to full infrastructure support — precision at every height.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <div key={s.title}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="tilt-card bg-white rounded-2xl overflow-hidden cursor-pointer group opacity-0 transition-all duration-400 hover:shadow-[0_20px_60px_rgba(232,25,44,0.12)]"
              style={{ transformStyle: 'preserve-3d', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.06)' }}
              onMouseMove={(e) => onMove(e, cardsRef.current[i])}
              onMouseLeave={() => onLeave(cardsRef.current[i])}>

              {/* Real image */}
              <div className="relative h-44 overflow-hidden">
                <img src={s.img} alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  loading="lazy" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)' }} />
                <span className="absolute top-3 right-3 font-mono-tech text-[9px] tracking-widest px-2 py-1 rounded"
                  style={{ background: '#e8192c', color: '#fff' }}>
                  {s.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2 group-hover:text-red-600 transition-colors">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: '#e8192c' }}>
                  <span>Learn more</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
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
