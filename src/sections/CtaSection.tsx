import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CtaSection() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Real background image */}
      <img
        src="Construction.jpg"
        alt="Industrial crane background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Red overlay */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(232,25,44,0.92) 0%, rgba(176,0,30,0.95) 100%)' }} />
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase mb-6 rounded"
            style={{ color: '#fff', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-white" />
            Ready to Lift?
          </span>
          <h2 className="font-display font-black text-white mt-4 mb-5" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
            Start Your Next Project<br />
            <span className="text-white/90">With AeroX Infra</span>
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Get a customized quote for your lifting requirements. Our team responds within 2 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact"
              className="relative overflow-hidden px-8 py-4 font-display font-semibold text-sm tracking-widest uppercase rounded bg-white text-red-600 hover:bg-gray-50 transition-all duration-300"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
              Get a Free Quote
            </Link>
            <Link to="/equipment"
              className="relative overflow-hidden px-8 py-4 font-display font-semibold text-sm tracking-widest uppercase rounded text-white border-2 border-white/50 hover:border-white hover:bg-white/10 transition-all duration-300">
              View Equipment
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
