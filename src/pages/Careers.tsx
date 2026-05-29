import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const JOBS = [
  { title: 'Senior Crane Operator',            dept: 'Operations',  location: 'Mumbai',    type: 'Full-time', exp: '5+ Years', skills: ['DGMS Certified', 'Mobile Crane', 'Safety Protocols'] },
  { title: 'Rigging Engineer',                 dept: 'Engineering', location: 'Delhi',     type: 'Full-time', exp: '3+ Years', skills: ['Lift Planning', 'AutoCAD', 'ASME Standards'] },
  { title: 'Safety Officer',                   dept: 'HSE',         location: 'Bangalore', type: 'Full-time', exp: '4+ Years', skills: ['NEBOSH', 'Risk Assessment', 'ISO 45001'] },
  { title: 'Equipment Maintenance Technician', dept: 'Maintenance', location: 'Chennai',   type: 'Full-time', exp: '3+ Years', skills: ['Hydraulics', 'Electrical', 'Preventive Maintenance'] },
  { title: 'Project Coordinator',              dept: 'Projects',    location: 'Hyderabad', type: 'Full-time', exp: '2+ Years', skills: ['MS Project', 'Coordination', 'Reporting'] },
  { title: 'Business Development Manager',     dept: 'Sales',       location: 'Mumbai',    type: 'Full-time', exp: '5+ Years', skills: ['B2B Sales', 'Infrastructure', 'CRM'] },
];

const PERKS = [
  { icon: '💰', title: 'Competitive Salary', desc: 'Industry-leading compensation with performance bonuses.' },
  { icon: '🏥', title: 'Health Insurance',   desc: 'Comprehensive medical coverage for you and your family.' },
  { icon: '📚', title: 'Training & Growth',  desc: 'Continuous learning with international certification support.' },
  { icon: '🌍', title: 'PAN India Exposure', desc: 'Work on landmark projects across India.' },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };

export default function Careers() {
  const [selected, setSelected] = useState<typeof JOBS[0] | null>(null);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Careers" title="Join the" highlight="AeroX Team"
        subtitle="Build your career with India's most advanced industrial lifting company." />

      <section className="py-20 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          {/* Perks */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {PERKS.map((p) => (
              <div key={p.title} className="bg-white rounded-xl p-6 text-center group transition-all duration-500 hover:-translate-y-1"
                style={cardStyle}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(232,25,44,0.12), 0 0 0 1px rgba(232,25,44,0.10)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-display font-bold text-gray-900 mb-2 text-sm group-hover:text-red-600 transition-colors">{p.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-12">
            <span className="section-tag mb-4 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
              Open Positions
            </span>
            <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Current <span style={{ color: '#e8192c' }}>Openings</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {JOBS.map((job) => (
              <div key={job.title} className="bg-white rounded-xl p-6 group transition-all duration-500 cursor-pointer"
                style={cardStyle}
                onClick={() => setSelected(job)}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(232,25,44,0.12), 0 0 0 1px rgba(232,25,44,0.10)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 mb-1 group-hover:text-red-600 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-3">
                      <span className="font-mono-tech text-xs" style={{ color: '#e8192c' }}>{job.dept}</span>
                      <span className="font-mono-tech text-xs text-gray-400">📍 {job.location}</span>
                      <span className="font-mono-tech text-xs text-gray-400">⏱ {job.exp}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-xs px-3 py-1 rounded border text-gray-500" style={{ borderColor: 'rgba(0,0,0,0.12)' }}>{job.type}</span>
                    <button className="px-4 py-2 rounded font-display font-semibold text-xs tracking-wider uppercase text-white transition-all duration-300"
                      style={{ background: '#e8192c', boxShadow: '0 4px 14px rgba(232,25,44,0.3)' }}>
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)' }}
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-8 max-w-lg w-full"
              style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.18)' }}
              onClick={(e) => e.stopPropagation()}>
              <div className="mb-6">
                <span className="font-mono-tech text-xs px-3 py-1 rounded"
                  style={{ background: 'rgba(232,25,44,0.08)', color: '#e8192c', border: '1px solid rgba(232,25,44,0.2)' }}>
                  {selected.dept}
                </span>
                <h3 className="font-display font-black text-2xl text-gray-900 mt-3 mb-1">{selected.title}</h3>
                <div className="flex gap-3 text-gray-400 text-xs font-mono-tech">
                  <span>📍 {selected.location}</span>
                  <span>⏱ {selected.exp}</span>
                  <span>💼 {selected.type}</span>
                </div>
              </div>
              <div className="mb-6">
                <div className="font-mono-tech text-xs text-gray-400 tracking-wider mb-3">REQUIRED SKILLS</div>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span key={s} className="font-mono-tech text-xs px-3 py-1 rounded border"
                      style={{ color: '#e8192c', borderColor: 'rgba(232,25,44,0.25)', background: 'rgba(232,25,44,0.05)' }}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <a href="mailto:careers@aeroxinfra.com"
                  className="flex-1 py-3 rounded-lg font-display font-semibold text-xs tracking-wider uppercase text-white text-center transition-all duration-300"
                  style={{ background: '#e8192c', boxShadow: '0 4px 14px rgba(232,25,44,0.3)' }}>
                  Send Resume
                </a>
                <button className="flex-1 py-3 rounded-lg font-display font-semibold text-xs tracking-wider uppercase text-gray-600 border transition-all duration-300 hover:border-red-400 hover:text-red-600"
                  style={{ border: '1px solid rgba(0,0,0,0.12)' }}
                  onClick={() => setSelected(null)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaSection />
    </main>
  );
}
