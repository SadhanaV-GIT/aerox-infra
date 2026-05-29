import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Equipment', path: '/equipment' },
  { label: 'Industries', path: '/industries' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

function AeroXLogo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 group">
      {/* Diamond icon */}
      <div className="relative w-9 h-9 flex-shrink-0">
        <div className="absolute inset-0 rotate-45 rounded-sm border-2 transition-all duration-300"
          style={{ borderColor: dark ? '#e8192c' : '#e8192c', boxShadow: '0 0 12px rgba(232,25,44,0.5)' }} />
        <div className="absolute inset-1.5 rotate-45 rounded-sm transition-all duration-300"
          style={{ background: 'linear-gradient(135deg,#e8192c,#8b0010)', boxShadow: '0 0 8px rgba(232,25,44,0.6)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-orbitron font-black text-[9px] text-white leading-none">AX</span>
        </div>
      </div>
      <div>
        <div className={`font-orbitron font-black text-lg tracking-[0.18em] leading-none ${dark ? 'text-gray-900' : 'text-white'}`}>AEROX</div>
        <div className="font-mono-tech text-[8px] tracking-[0.55em] leading-none mt-0.5" style={{ color: '#e8192c' }}>INFRA</div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [hidden, setHidden]         = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY    = useRef(0);
  const wrapRef  = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setHidden(y > lastY.current && y > 300);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    gsap.to(wrapRef.current, { y: hidden ? -130 : 0, duration: 0.4, ease: 'power3.inOut' });
  }, [hidden]);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const isWhiteNav = true; // always white

  return (
    <div ref={wrapRef} className="fixed top-0 left-0 right-0 z-[1000]">

      {/* ── TOP RED BAR ─────────────────────────────────────────────────── */}
      <div className="hidden lg:block" style={{ background: '#e8192c' }}>
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {[{ icon: '📞', text: '+91 93458 69382' }, { icon: '✉️', text: 'sadhanav.1206@gmail.com' }].map((c) => (
              <div key={c.text} className="flex items-center gap-1.5 group cursor-pointer">
                <span className="text-xs">{c.icon}</span>
                <span className="font-mono-tech text-[10px] tracking-wider text-white/80 group-hover:text-white transition-colors">{c.text}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {[
                { icon: 'in', label: 'LinkedIn' },
                { icon: '𝕏', label: 'Twitter' },
                { icon: '▶', label: 'YouTube' },
                { icon: '◉', label: 'Instagram' },
              ].map((s) => (
                <a key={s.label} href="#" aria-label={s.label}
                  className="w-6 h-6 flex items-center justify-center text-[10px] text-white/70 hover:text-white hover:bg-white/20 rounded transition-all duration-200"
                  style={{ fontFamily: 'monospace' }}>{s.icon}</a>
              ))}
            </div>
            <div className="w-px h-4 bg-white/30" />
            <a href="#" className="flex items-center gap-1.5 group bg-white/15 hover:bg-white/25 px-3 py-1 rounded transition-all duration-200">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="font-mono-tech text-[10px] tracking-wider text-white">DOWNLOAD BROCHURE</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ─────────────────────────────────────────────────── */}
      <nav className="transition-all duration-400"
        style={{
          background: isWhiteNav ? 'rgba(255,255,255,0.97)' : 'rgba(8,9,15,0.0)',
          backdropFilter: isWhiteNav ? 'blur(30px)' : 'none',
          boxShadow: isWhiteNav ? '0 2px 30px rgba(0,0,0,0.12), 0 1px 0 rgba(232,25,44,0.15)' : 'none',
          borderBottom: isWhiteNav ? '1px solid rgba(232,25,44,0.12)' : 'none',
          padding: isWhiteNav ? '10px 0' : '18px 0',
        }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <Link to="/">
            <AeroXLogo dark={isWhiteNav} />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link key={link.path} to={link.path}
                  className={`relative px-4 py-2 font-display font-semibold text-sm tracking-wide transition-all duration-200 group ${
                    active
                      ? isWhiteNav ? 'text-red-600' : 'text-white'
                      : isWhiteNav ? 'text-gray-700 hover:text-red-600' : 'text-white/70 hover:text-white'
                  }`}>
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${active ? 'w-4/5' : 'w-0 group-hover:w-4/5'}`}
                    style={{ background: '#e8192c', boxShadow: active ? '0 0 8px rgba(232,25,44,0.8)' : 'none' }} />
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link to="/contact" className="btn-red text-xs py-2.5 px-6">Get a Quote</Link>
          </div>

          {/* Hamburger */}
          <button className="lg:hidden p-2 flex flex-col gap-1.5" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <span className={`block h-0.5 w-6 transition-all duration-300 origin-center ${isWhiteNav ? 'bg-gray-800' : 'bg-white'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-5 transition-all duration-300 ${isWhiteNav ? 'bg-gray-600' : 'bg-white/60'} ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 transition-all duration-300 origin-center ${isWhiteNav ? 'bg-gray-800' : 'bg-white'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-white/10 overflow-hidden"
            style={{ background: 'rgba(8,9,15,0.97)', backdropFilter: 'blur(40px)' }}>
            <div className="px-6 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div key={link.path} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link to={link.path}
                    className={`flex items-center gap-3 py-3 px-3 font-display font-semibold tracking-wide text-sm border-b border-white/5 transition-all ${location.pathname === link.path ? 'text-red-400' : 'text-white/60 hover:text-white'}`}>
                    {location.pathname === link.path && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/contact" className="btn-red mt-4 text-center text-xs">Get a Quote</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
