import { useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = {
  'Quick Links': [
    { label: 'Home',        path: '/' },
    { label: 'About Us',    path: '/about' },
    { label: 'Equipment',   path: '/equipment' },
    { label: 'Industries',  path: '/industries' },
    { label: 'Gallery',     path: '/gallery' },
    { label: 'Contact',     path: '/contact' },
  ],
  'Services': [
    { label: 'Crane Rental',        path: '/services' },
    { label: 'Boom Lifts',          path: '/services' },
    { label: 'Scissor Lifts',       path: '/services' },
    { label: 'Industrial Lifting',  path: '/services' },
    { label: 'Heavy Equipment',     path: '/services' },
    { label: 'Infrastructure',      path: '/services' },
  ],
};

const SOCIALS = [
  { label: 'LinkedIn',  icon: 'in', href: '#' },
  { label: 'Twitter',   icon: '𝕏',  href: '#' },
  { label: 'YouTube',   icon: '▶',  href: '#' },
  { label: 'Instagram', icon: '◉',  href: '#' },
];

function AeroXLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative w-9 h-9 flex-shrink-0">
        <div className="absolute inset-0 rotate-45 rounded-sm border-2" style={{ borderColor: '#e8192c', boxShadow: '0 0 12px rgba(232,25,44,0.5)' }} />
        <div className="absolute inset-1.5 rotate-45 rounded-sm" style={{ background: 'linear-gradient(135deg,#e8192c,#8b0010)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-orbitron font-black text-[8px] text-white">AX</span>
        </div>
      </div>
      <div>
        <div className="font-orbitron font-black text-lg tracking-[0.18em] text-white">AEROX</div>
        <div className="font-mono-tech text-[8px] tracking-[0.55em] mt-0.5" style={{ color: '#e8192c' }}>INFRA</div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-gray-100" style={{ background: '#1a1a2e' }}>
      {/* Subtle industrial bg */}
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=600&fit=crop&q=60"
        alt="" className="absolute inset-0 w-full h-full object-cover opacity-5" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />

      <div className="max-w-7xl mx-auto px-6 py-18 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand col */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5"><AeroXLogo /></Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              India's most advanced crane rental and industrial lifting solutions. Precision, safety, and technology at every height.
            </p>
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-8 h-8 glass rounded flex items-center justify-center text-[11px] text-white/40 hover:text-white transition-all duration-200 hover:border-red-500/40"
                  style={{ fontFamily: 'monospace', border: '1px solid rgba(255,255,255,0.07)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 12px rgba(232,25,44,0.4)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(232,25,44,0.4)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = ''; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white text-sm tracking-wider mb-5 flex items-center gap-2">
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-white/45 text-sm hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1.5 group">
                      <span className="w-0 h-px group-hover:w-3 transition-all duration-200" style={{ background: '#e8192c' }} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-white text-sm tracking-wider mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 rounded-full" style={{ background: '#e8192c' }} />
              Newsletter
            </h4>
            <p className="text-white/40 text-xs leading-relaxed mb-4">Get the latest updates on equipment and projects.</p>
            {sent ? (
              <div className="font-mono-tech text-xs text-green-400 py-3">✓ Subscribed successfully!</div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-2">
                <input type="email" required placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2.5 text-white text-xs placeholder-white/25 focus:outline-none focus:border-red-500/50 transition-colors" />
                <button type="submit" className="btn-red text-xs py-2.5 px-4 w-full">Subscribe</button>
              </form>
            )}
          </div>
        </div>

        {/* Contact bar */}
        <div className="glass neon-border rounded-xl p-5 mb-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: '📞', label: 'Call Us',      value: '+91 93458 69382' },
            { icon: '✉️', label: 'Email Us',     value: 'sadhanav.1206@gmail.com' },
            { icon: '📍', label: 'Head Office',  value: 'Perunayakam Palayam, Coimbatore' },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: 'rgba(232,25,44,0.12)', border: '1px solid rgba(232,25,44,0.22)' }}>
                {c.icon}
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-wider" style={{ color: '#e8192c' }}>{c.label}</div>
                <div className="font-display font-semibold text-white text-sm mt-0.5">{c.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <div className="font-mono-tech text-xs text-white/30">© {new Date().getFullYear()} AeroX Infra Pvt. Ltd. All rights reserved.</div>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Safety Policy'].map((item) => (
              <a key={item} href="#" className="font-mono-tech text-xs text-white/30 hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
