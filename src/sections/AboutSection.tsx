import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

const BULLETS = [
  'DGMS certified operators with 5+ years experience',
  'ISO 9001:2015 certified safety management',
  'PAN India operations across 50+ cities',
  '24/7 emergency support and rapid deployment',
  'Latest IoT-enabled fleet monitoring system',
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.about-left', { opacity: 0, x: -50 }, {
      opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
    gsap.fromTo('.about-right', { opacity: 0, x: 50 }, {
      opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="about-left opacity-0">
            <span className="section-tag mb-5 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
              About AeroX Infra
            </span>
            <h2 className="font-display font-black mt-4 mb-6 leading-tight text-gray-900"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
              India's Most Trusted<br />
              <span style={{ color: '#e8192c' }}>Lifting Partner</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5 text-sm">
              Founded in 2009, AeroX Infra has grown from a 5-crane fleet in Mumbai to India's most advanced crane rental and industrial lifting solutions company. We power the nation's most iconic infrastructure projects with precision, safety, and cutting-edge technology.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8 text-sm">
              With 200+ machines, 500+ completed projects, and operations across 50+ cities, we are the preferred lifting partner for India's largest construction, energy, and industrial companies.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(232,25,44,0.12)', border: '1px solid rgba(232,25,44,0.25)' }}>
                    <svg className="w-2.5 h-2.5" fill="none" stroke="#e8192c" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <a href="/about" className="btn-red inline-flex items-center gap-2 text-xs">
              Learn More About Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* RIGHT — Real image */}
          <div className="about-right opacity-0 relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="relative rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(232,25,44,0.12)' }}>
              <img
                src="boom lift.jpg"
                alt="Industrial crane at construction site"
                className="w-full h-96 object-cover"
                loading="lazy"
              />
              {/* Overlay with red tint */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(232,25,44,0.15) 100%)' }} />
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 rounded-tl-lg" style={{ borderColor: '#e8192c' }} />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 rounded-tr-lg" style={{ borderColor: '#e8192c' }} />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 rounded-bl-lg" style={{ borderColor: '#e8192c' }} />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 rounded-br-lg" style={{ borderColor: '#e8192c' }} />
            </motion.div>

            {/* Floating stat badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-5 -left-5 bg-white rounded-xl px-5 py-4"
              style={{ boxShadow: '0 8px 30px rgba(232,25,44,0.15)', border: '1px solid rgba(232,25,44,0.18)' }}>
              <div className="font-orbitron font-black text-2xl" style={{ color: '#e8192c' }}>500+</div>
              <div className="font-mono-tech text-xs text-gray-500 mt-0.5">Projects Completed</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-5 -right-5 bg-white rounded-xl px-5 py-4"
              style={{ boxShadow: '0 8px 30px rgba(232,25,44,0.15)', border: '1px solid rgba(232,25,44,0.18)' }}>
              <div className="font-orbitron font-black text-2xl" style={{ color: '#e8192c' }}>200+</div>
              <div className="font-mono-tech text-xs text-gray-500 mt-0.5">Machines Available</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
