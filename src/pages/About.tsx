import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import CtaSection from '../sections/CtaSection';

const MILESTONES = [
  { year: '2009', title: 'Founded',           desc: 'AeroX Infra established in Mumbai with a fleet of 5 cranes.' },
  { year: '2013', title: 'PAN India Expansion', desc: 'Expanded operations to 15 cities across India.' },
  { year: '2017', title: 'ISO Certification', desc: 'Achieved ISO 9001:2015 certification for quality management.' },
  { year: '2020', title: '200+ Fleet',        desc: 'Grew fleet to 200+ machines including aerial work platforms.' },
  { year: '2023', title: 'Smart Technology',  desc: 'Launched IoT-enabled fleet monitoring and telematics system.' },
  { year: '2024', title: '500+ Projects',     desc: 'Completed 500+ major infrastructure projects across India.' },
];

const TEAM = [
  { name: 'Arjun Mehta',   role: 'CEO & Founder',   exp: '20+ Years' },
  { name: 'Priya Nair',    role: 'COO',              exp: '15+ Years' },
  { name: 'Rahul Sharma',  role: 'Chief Engineer',   exp: '18+ Years' },
  { name: 'Sunita Patel',  role: 'Safety Director',  exp: '12+ Years' },
];

const cardStyle = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };
const cardHover = { boxShadow: '0 12px 40px rgba(232,25,44,0.12), 0 0 0 1px rgba(232,25,44,0.15)' };

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo('.milestone-item', { opacity: 0, x: -40 }, {
      opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: timelineRef.current, start: 'top 75%' },
    });
    gsap.fromTo('.team-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.team-section', start: 'top 75%' },
    });
  }, []);

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="About AeroX Infra" title="India's Most Trusted" highlight="Lifting Partner"
        subtitle="15 years of precision, safety, and innovation in industrial lifting solutions." />

      {/* Story */}
      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <span className="section-tag mb-4 inline-flex">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
                Our Story
              </span>
              <h2 className="font-display font-black text-gray-900 mt-4 mb-6" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
                Built on <span style={{ color: '#e8192c' }}>Precision & Trust</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4 text-sm">Founded in 2009, AeroX Infra began with a vision to transform India's industrial lifting landscape. Starting with a modest fleet of 5 cranes in Mumbai, we have grown into India's most advanced crane rental and lifting solutions company.</p>
              <p className="text-gray-500 leading-relaxed mb-4 text-sm">Today, with 200+ machines, 500+ completed projects, and operations across 50+ cities, we are the preferred lifting partner for India's largest infrastructure, energy, and construction companies.</p>
              <p className="text-gray-500 leading-relaxed text-sm">Our commitment to safety, technology, and precision has earned us the trust of industry giants like L&T, Adani, NHAI, and ONGC.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
              className="bg-white rounded-2xl p-10 grid grid-cols-2 gap-6" style={cardStyle}>
              {[['500+', 'Projects'], ['200+', 'Machines'], ['50+', 'Cities'], ['15+', 'Years']].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="font-orbitron font-black text-3xl" style={{ color: '#e8192c' }}>{n}</div>
                  <div className="font-mono-tech text-xs text-gray-400 mt-1 tracking-wider">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 relative" style={{ background: '#f8f9fb' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-tag mb-4 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
              Our Journey
            </span>
            <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              15 Years of <span style={{ color: '#e8192c' }}>Excellence</span>
            </h2>
          </div>
          <div ref={timelineRef} className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(180deg, #e8192c, rgba(232,25,44,0.1))' }} />
            {MILESTONES.map((m, i) => (
              <div key={i} className="milestone-item opacity-0 flex gap-8 mb-8 relative">
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center z-10"
                  style={{ border: '2px solid rgba(232,25,44,0.3)', boxShadow: '0 4px 16px rgba(232,25,44,0.10)' }}>
                  <span className="font-orbitron font-bold text-xs" style={{ color: '#e8192c' }}>{m.year}</span>
                </div>
                <div className="bg-white rounded-xl p-6 flex-1" style={cardStyle}>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{m.title}</h3>
                  <p className="text-gray-500 text-sm">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-tag mb-4 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
              Leadership
            </span>
            <h2 className="font-display font-black text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Meet the <span style={{ color: '#e8192c' }}>Team</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="team-card opacity-0 bg-white rounded-xl p-6 text-center group transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                style={cardStyle}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardHover.boxShadow; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(232,25,44,0.08)', border: '2px solid rgba(232,25,44,0.18)' }}>👤</div>
                <h3 className="font-display font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">{member.name}</h3>
                <div className="font-mono-tech text-xs mb-1" style={{ color: '#e8192c' }}>{member.role}</div>
                <div className="font-mono-tech text-xs text-gray-400">{member.exp}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
