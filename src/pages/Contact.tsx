import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwrAjelRtvsVmYXAIqwnXC2oVuNNImE1vQvlYZIbn-C4XgvxV9oBiJ8qfJMn6W0AyUl/exec';
const PHONE = '+919345869382';
const EMAIL = 'sadhanav.1206@gmail.com';

const CONTACT_INFO = [
  { icon: '📞', label: 'Call Us',     value: '+91 93458 69382',              sub: 'Mon–Sat, 8AM – 8PM',      href: `tel:${PHONE}`,                                         external: false, action: 'Tap to Call' },
  { icon: '✉️', label: 'Email Us',    value: 'sadhanav.1206@gmail.com',      sub: 'Response within 2 hours', href: `mailto:${EMAIL}?subject=Quote Request - AeroX Infra`,  external: false, action: 'Send Email'  },
  { icon: '📍', label: 'Head Office', value: 'Perunayakam Palayam',          sub: 'Coimbatore, Tamil Nadu',  href: 'https://maps.google.com/?q=Perunayakam+Palayam,Coimbatore', external: true,  action: 'View on Map' },
  { icon: '💬', label: 'WhatsApp',    value: '+91 93458 69382',              sub: '24/7 Quick Response',     href: `https://wa.me/${PHONE}`,                                external: true,  action: 'Chat Now'    },
];

const SERVICES = ['Crane Rental', 'Boom Lifts', 'Scissor Lifts', 'Industrial Lifting', 'Heavy Equipment', 'Infrastructure Support'];

type FormState = { name: string; company: string; phone: string; email: string; service: string; message: string };
type Status    = 'idle' | 'loading' | 'success' | 'error';

const EMPTY: FormState = { name: '', company: '', phone: '', email: '', service: '', message: '' };

const cardStyle  = { boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.07)' };
const hoverStyle = { boxShadow: '0 12px 40px rgba(232,25,44,0.14), 0 0 0 1px rgba(232,25,44,0.12)' };
const inputCls   = 'w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-red-400 focus:bg-white transition-all duration-300';

export default function Contact() {
  const [form, setForm]         = useState<FormState>(EMPTY);
  const [status, setStatus]     = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    gsap.fromTo('.contact-card', { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.3,
    });
  }, []);

const handleChange = (k: keyof FormState) =>
  (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    console.log(k, e.target.value);
    setForm(prev => ({
      ...prev,
      [k]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const formData = new FormData();
    formData.append('name',    form.name.trim());
    formData.append('company', form.company.trim());
    formData.append('phone',   form.phone.trim());
    formData.append('email',   form.email.trim());
    formData.append('service', form.service);
    formData.append('message', form.message.trim());

    try {
      await fetch(SCRIPT_URL, { method: 'POST', body: formData, mode: 'no-cors' });
      setStatus('success');
      setForm(EMPTY);
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again or call us directly.');
    }
  };

  return (
    <main style={{ background: '#ffffff' }}>
      <PageHeader tag="Contact Us" title="Get In" highlight="Touch"
        subtitle="Our team responds within 2 hours. Get a customized quote for your project." />

      <section className="py-24 relative" style={{ background: '#ffffff' }}>
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">

          {/* Contact cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {CONTACT_INFO.map((c) => (
              <a key={c.label} href={c.href}
                target={c.external ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="contact-card opacity-0 bg-white rounded-xl p-5 text-center group transition-all duration-300 hover:-translate-y-1 block"
                style={cardStyle}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = hoverStyle.boxShadow; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = cardStyle.boxShadow; }}>
                <div className="text-3xl mb-3">{c.icon}</div>
                <div className="font-mono-tech text-xs mb-1" style={{ color: '#e8192c' }}>{c.label}</div>
                <div className="font-display font-semibold text-gray-900 text-sm mb-1 break-all">{c.value}</div>
                <div className="font-mono-tech text-xs text-gray-400 mb-2">{c.sub}</div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all" style={{ color: '#e8192c' }}>
                  {c.action}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            ))}
          </div>

          {/* Quick action strip */}
          <div className="flex flex-wrap gap-3 mb-14 justify-center">
            <a href={`tel:${PHONE}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: '#e8192c', boxShadow: '0 4px 16px rgba(232,25,44,0.35)' }}>
              📞 Call Now
            </a>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: '#25D366', boxShadow: '0 4px 16px rgba(37,211,102,0.35)' }}>
              💬 WhatsApp
            </a>
            <a href={`mailto:${EMAIL}?subject=Quote Request - AeroX Infra`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: '#f8f9fb', color: '#374151', border: '1px solid rgba(0,0,0,0.10)' }}>
              ✉️ Send Email
            </a>
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <div className="bg-white rounded-2xl p-8" style={cardStyle}>
                <h2 className="font-display font-black text-2xl text-gray-900 mb-1">Request a Quote</h2>
                <p className="text-gray-500 text-sm mb-8">Fill in your details — we respond within 2 hours.</p>

                {status === 'success' ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12">
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="font-display font-black text-xl text-gray-900 mb-2">Quote Request Sent!</h3>
                    <p className="text-gray-500 text-sm mb-2">Our team will contact you within 2 hours.</p>
                    <p className="text-gray-400 text-xs mb-6">
                      Urgent? Call{' '}
                      <a href={`tel:${PHONE}`} className="font-semibold" style={{ color: '#e8192c' }}>+91 93458 69382</a>
                    </p>
                    <button className="px-6 py-3 rounded-lg font-display font-semibold text-sm tracking-wider uppercase text-white"
                      style={{ background: '#e8192c' }}
                      onClick={() => { setStatus('idle'); setErrorMsg(''); }}>
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Your Name *</label>
                        <input required className={inputCls} placeholder="Rajesh Kumar"
                          value={form.name} onChange={handleChange('name')} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Company</label>
                        <input className={inputCls} placeholder="Company Name"
                          value={form.company} onChange={handleChange('company')} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Phone *</label>
                        <input required type="tel" className={inputCls} placeholder="+91 98765 43210"
                          value={form.phone} onChange={handleChange('phone')} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Email *</label>
                        <input required type="email" className={inputCls} placeholder="you@company.com"
                          value={form.email} onChange={handleChange('email')} />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Service Required *</label>
                      <select required className={inputCls} value={form.service} onChange={handleChange('service')}>
                        <option value="" disabled>Select a service...</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-mono-tech text-[10px] tracking-wider text-gray-400 uppercase">Project Details *</label>
                      <textarea required rows={4} className={inputCls}
                        placeholder="Describe your project — location, duration, equipment needed..."
                        value={form.message} onChange={handleChange('message')} />
                    </div>

                    {status === 'error' && errorMsg && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-red-600 text-xs leading-relaxed">⚠️ {errorMsg}</p>
                      </div>
                    )}

                    <button type="submit" disabled={status === 'loading'}
                      className="w-full py-4 rounded-lg font-display font-bold text-sm tracking-widest uppercase text-white transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      style={{ background: 'linear-gradient(135deg,#e8192c,#b0001e)', boxShadow: '0 4px 20px rgba(232,25,44,0.35)' }}>
                      {status === 'loading' ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Sending...
                        </>
                      ) : 'Send Quote Request'}
                    </button>

                    <p className="text-center text-xs text-gray-400">
                      Or call us at{' '}
                      <a href={`tel:${PHONE}`} className="font-semibold underline" style={{ color: '#e8192c' }}>
                        +91 93458 69382
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map + Office hours */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }} viewport={{ once: true }} className="flex flex-col gap-6">

              <div className="bg-white rounded-2xl overflow-hidden" style={{ ...cardStyle, minHeight: '300px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.5!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183a6b4!2sPerunayakam%20Palayam%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%" height="300" style={{ border: 0, display: 'block' }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="AeroX Infra Office Location"
                />
              </div>

              <div className="bg-white rounded-xl p-6" style={cardStyle}>
                <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-4 h-0.5 rounded-full" style={{ background: '#e8192c' }} />
                  Office Hours
                </h3>
                {([
                  ['Monday – Friday', '8:00 AM – 8:00 PM', false],
                  ['Saturday',        '9:00 AM – 6:00 PM', false],
                  ['Sunday',          'Closed',             false],
                  ['Emergency Line',  '24/7 Available',     true ],
                ] as [string, string, boolean][]).map(([day, time, red]) => (
                  <div key={day} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                    <span className="font-mono-tech text-xs text-gray-500">{day}</span>
                    <span className="font-mono-tech text-xs font-semibold" style={{ color: red ? '#e8192c' : '#374151' }}>{time}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: '#e8192c', boxShadow: '0 4px 16px rgba(232,25,44,0.3)' }}>
                  📞 Call Now
                </a>
                <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: '#25D366', boxShadow: '0 4px 16px rgba(37,211,102,0.3)' }}>
                  💬 WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
