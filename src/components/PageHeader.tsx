import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PageHeaderProps {
  tag: string;
  title: string;
  highlight: string;
  subtitle?: string;
}

export default function PageHeader({ tag, title, highlight, subtitle }: PageHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(ref.current?.children ?? [], { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.2,
    });
  }, []);

  return (
    <section className="relative pt-36 pb-16 overflow-hidden" style={{ background: '#ffffff' }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Red top accent */}
      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />
      {/* Soft red radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(232,25,44,0.05) 0%, transparent 70%)' }} />
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.07)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <span className="section-tag mb-4 inline-flex">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
          {tag}
        </span>
        <h1 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
          {title} <span style={{ color: '#e8192c' }}>{highlight}</span>
        </h1>
        {subtitle && <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
      </div>
    </section>
  );
}
