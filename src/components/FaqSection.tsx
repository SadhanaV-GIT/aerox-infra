import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { faqItems } from '../utils/data';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mt-16 rounded-[3rem] border border-white/10 bg-slate-950/80 p-8 shadow-[0_40px_90px_rgba(0,0,0,0.16)] sm:p-10">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Questions answered with clarity.</h2>
      </div>
      <div className="mt-8 space-y-4">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-white"
              >
                <span className="font-semibold">{item.question}</span>
                <span className="text-2xl text-blue-300">{isOpen ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden px-6 pb-5 text-slate-400"
                  >
                    <p>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
