import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  { q: 'What types of cranes does AeroX Infra offer for rent?', a: 'We offer mobile cranes (up to 500T), truck-mounted cranes, tower cranes, crawler cranes, and pick-and-carry cranes. All equipment comes with certified operators and safety gear.' },
  { q: 'How quickly can AeroX deploy equipment to my project site?', a: 'We guarantee equipment deployment within 24 hours for most locations across India. For remote sites, we typically mobilize within 48-72 hours with full logistics support.' },
  { q: 'Are your operators certified and trained?', a: 'Yes, all our operators hold DGMS certification and have a minimum of 5 years of hands-on experience. Regular safety training is mandatory for all team members.' },
  { q: 'Do you provide equipment for projects outside major cities?', a: 'Absolutely. We operate across 50+ cities in India including tier-2 and tier-3 locations. Our PAN India network ensures coverage for remote industrial and infrastructure projects.' },
  { q: 'What safety standards does AeroX Infra follow?', a: 'We are ISO 9001:2015 certified and follow IS:3177, IS:4573, and international ASME B30 standards. Every lift is preceded by a detailed lift plan and risk assessment.' },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28 relative" style={{ background: '#f8f9fb' }}>
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-tag mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
            FAQ
          </span>
          <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Frequently Asked <span style={{ color: '#e8192c' }}>Questions</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div key={i} className={`bg-white rounded-xl overflow-hidden transition-all duration-300 ${open === i ? 'shadow-[0_4px_20px_rgba(232,25,44,0.12)]' : 'shadow-sm'}`}
              style={{ border: open === i ? '1px solid rgba(232,25,44,0.2)' : '1px solid rgba(0,0,0,0.07)' }}>
              <button className="w-full flex items-center justify-between p-6 text-left group" onClick={() => setOpen(open === i ? null : i)}>
                <span className={`font-display font-semibold text-sm leading-relaxed pr-4 transition-colors ${open === i ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>
                  {faq.q}
                </span>
                <span className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${open === i ? 'rotate-45' : 'border-white/20'}`}
                  style={open === i ? { borderColor: '#e8192c', background: 'rgba(232,25,44,0.15)' } : {}}>
                  <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
