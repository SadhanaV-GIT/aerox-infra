import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  { name: 'Rajesh Kumar',  role: 'Project Director, L&T Construction', text: 'AeroX Infra delivered 3 tower cranes to our Mumbai high-rise project within 24 hours. Their certified operators and safety protocols are unmatched in the industry.', rating: 5 },
  { name: 'Priya Sharma',  role: 'Operations Head, Adani Ports',       text: 'We have been using AeroX for all our port construction lifting needs. Their 500T mobile crane fleet and 24/7 support have been game-changers for our projects.', rating: 5 },
  { name: 'Vikram Singh',  role: 'Site Manager, NHAI',                  text: 'For our highway flyover project, AeroX provided the exact equipment we needed with zero downtime. Professional team, premium equipment, and excellent service.', rating: 5 },
  { name: 'Anita Patel',   role: 'CEO, Greenfield Energy',              text: 'AeroX handled our wind turbine installation with precision. Their specialized lifting solutions and experienced operators made a complex project look effortless.', rating: 5 },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const interval = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    interval.current = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(interval.current);
  }, []);

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            Client Testimonials
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Trusted by <span style={{ color: '#e8192c' }}>Industry Leaders</span>
          </h2>
        </div>

        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div key={current}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -28, scale: 0.97 }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-2xl p-10 text-center" style={{ boxShadow: '0 4px 30px rgba(232,25,44,0.08)', border: '1px solid rgba(232,25,44,0.12)' }}>
              <div className="text-4xl mb-5 font-serif opacity-25" style={{ color: '#e8192c' }}>"</div>
              <p className="text-gray-600 text-lg leading-relaxed mb-7 italic">{TESTIMONIALS[current].text}</p>
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: TESTIMONIALS[current].rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <div className="font-display font-bold text-gray-900">{TESTIMONIALS[current].name}</div>
              <div className="font-mono-tech text-xs mt-1" style={{ color: '#e8192c' }}>{TESTIMONIALS[current].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-7">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-8' : 'w-2 bg-white/15'}`}
              style={i === current ? { background: '#e8192c', boxShadow: '0 0 8px rgba(232,25,44,0.6)' } : {}} />
          ))}
        </div>
      </div>
    </section>
  );
}
