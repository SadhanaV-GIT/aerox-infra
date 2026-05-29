import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';

const FEATURES = [
  { icon: '⚙️', label: 'Access to Latest Equipment' },
  { icon: '🎓', label: 'Expert Support & Training' },
  { icon: '📈', label: 'Flexibility & Scalability' },
];

const HEX_CARDS = [
  {
    img: 'Truck Mounted Cranes.jpg',
    label: 'Tower Cranes', delay: 0,
  },
  {
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=400&fit=crop&q=80',
    label: 'Truck Cranes', delay: 0.3,
  },
  {
    img: 'boom lift.jpg',
    label: 'Boom Lifts', delay: 0.6,
  },
  {
    img: 'Scissor lift.jpg',
    label: 'Scissor Lifts', delay: 0.9,
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const mouseGlow  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo('.hero-tag',  { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo('.hero-h1',   { opacity: 0, y: 50, skewY: 2 }, { opacity: 1, y: 0, skewY: 0, duration: 1, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-sub',  { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('.hero-feat', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-cta',  { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hex-card',  { opacity: 0, scale: 0.8, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.4)' }, '-=0.4');

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; o: number };
    const pts: P[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.3, o: Math.random() * 0.25 + 0.05,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,25,44,${p.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onMouse = (e: MouseEvent) => {
      if (mouseGlow.current)
        gsap.to(mouseGlow.current, { x: e.clientX - 200, y: e.clientY - 200, duration: 0.8, ease: 'power2.out' });
    };
    window.addEventListener('mousemove', onMouse);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f8f9fb 0%, #fff5f5 40%, #fff8f8 100%)' }}>

      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 30% 50%, rgba(232,25,44,0.07) 0%, transparent 65%)' }} />
      <div ref={mouseGlow} className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,25,44,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Geometric accents */}
      <div className="absolute top-20 right-0 w-64 h-64 opacity-10 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #e8192c, transparent)', clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }} />
      <div className="absolute top-1/3 left-0 w-full h-px opacity-15"
        style={{ background: 'linear-gradient(90deg, transparent, #e8192c, transparent)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>
            <div className="hero-tag opacity-0 mb-6">
              <span className="section-tag">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#e8192c' }} />
                India's #1 Industrial Lifting Solutions
              </span>
            </div>

            <h1 className="hero-h1 opacity-0 font-display font-black leading-[1.0] mb-6"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)' }}>
              <span className="text-gray-900 block">INDIA'S</span>
              <span className="relative inline-block my-1">
                <span className="relative z-10 text-white px-3 py-1">TRUSTED CRANE</span>
                <span className="absolute inset-0 rounded-lg"
                  style={{ background: 'linear-gradient(135deg,#e8192c,#b0001e)', boxShadow: '0 0 30px rgba(232,25,44,0.4)' }} />
              </span>
              <span className="text-gray-900 block mt-1">& LIFTING EXPERTS</span>
            </h1>

            <p className="hero-sub opacity-0 text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              High-performance cranes for construction, infrastructure, industrial lifting & turnkey heavy projects across India.
            </p>

            <div className="flex flex-col gap-3 mb-10">
              {FEATURES.map((f) => (
                <div key={f.label} className="hero-feat opacity-0 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base"
                    style={{ background: 'rgba(232,25,44,0.10)', border: '1px solid rgba(232,25,44,0.22)' }}>
                    {f.icon}
                  </div>
                  <span className="font-display font-semibold text-gray-700 text-sm tracking-wide">{f.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-cta opacity-0 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-red group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  GET A QUOTE
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }} />
              </Link>
              <Link to="/services" className="btn-outline-red group">
                <span className="flex items-center gap-2">
                  EXPLORE SERVICES
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            </div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.7 }}
              className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-200">
              {[['500+', 'Projects'], ['200+', 'Machines'], ['50+', 'Cities'], ['15+', 'Years']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-orbitron font-black text-2xl" style={{ color: '#e8192c' }}>{n}</div>
                  <div className="font-mono-tech text-xs text-gray-400 tracking-wider mt-0.5">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Real image cards */}
          <div className="relative flex items-center justify-center min-h-[480px]">
            <div className="absolute w-80 h-80 rounded-full spin-cw pointer-events-none"
              style={{ border: '1px solid rgba(232,25,44,0.10)' }} />
            <div className="absolute w-60 h-60 rounded-full spin-ccw pointer-events-none"
              style={{ border: '1px dashed rgba(232,25,44,0.07)' }} />

            <div className="relative z-10 grid grid-cols-2 gap-5">
              {HEX_CARDS.map((card, i) => (
                <motion.div
                  key={card.label}
                  className="hex-card opacity-0"
                  whileHover={{ scale: 1.05, rotateY: 6, rotateX: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className={`relative w-44 h-44 rounded-2xl overflow-hidden cursor-pointer ${i % 2 === 1 ? 'mt-8' : ''}`}
                    style={{
                      border: '2px solid rgba(232,25,44,0.22)',
                      boxShadow: '0 10px 35px rgba(0,0,0,0.14), 0 2px 8px rgba(232,25,44,0.10)',
                    }}>
                    {/* Real image */}
                    <img
                      src={card.img}
                      alt={card.label}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)' }} />
                    {/* Red top accent */}
                    <div className="absolute top-0 left-0 right-0 h-0.5"
                      style={{ background: 'linear-gradient(90deg, #e8192c, #ff6677)' }} />
                    {/* Label */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="font-display font-bold text-white text-sm tracking-wide drop-shadow-lg">{card.label}</div>
                      <div className="mt-1 w-6 h-0.5 rounded-full" style={{ background: '#e8192c' }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono-tech text-[10px] text-gray-400 tracking-widest">SCROLL</span>
        <div className="w-px h-10" style={{ background: 'linear-gradient(180deg, #e8192c, transparent)' }} />
      </motion.div>
    </section>
  );
}
