import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const BOOT = ['INITIALIZING AEROX SYSTEMS...','LOADING EQUIPMENT DATABASE...','CALIBRATING 3D ENVIRONMENT...','ESTABLISHING SECURE CONNECTION...'];

export default function LoadingScreen() {
  const barRef     = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const ring1      = useRef<HTMLDivElement>(null);
  const ring2      = useRef<HTMLDivElement>(null);
  const linesRef   = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const obj = { val: 0 };
    const tl  = gsap.timeline();
    tl.fromTo([ring1.current, ring2.current], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.9, stagger: 0.18, ease: 'back.out(1.6)' })
      .fromTo('.ll-brand', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo(linesRef.current, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.28, stagger: 0.11, ease: 'power2.out' }, '-=0.1')
      .to(barRef.current, { width: '100%', duration: 1.7, ease: 'power2.inOut' }, '-=0.1')
      .to(obj, { val: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => { if (percentRef.current) percentRef.current.textContent = Math.round(obj.val).toString(); } }, '<');
    gsap.to(ring1.current, { rotation: 360,  duration: 9,  repeat: -1, ease: 'none' });
    gsap.to(ring2.current, { rotation: -360, duration: 14, repeat: -1, ease: 'none' });
  }, []);

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden" style={{ background: '#08090f' }}>
      <div className="grid-bg absolute inset-0 opacity-20" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(232,25,44,0.10) 0%, transparent 70%)' }} />
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Rings */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          <div ref={ring1} className="absolute inset-0 rounded-full opacity-0" style={{ border: '1px solid rgba(232,25,44,0.45)', boxShadow: '0 0 22px rgba(232,25,44,0.25)' }} />
          <div ref={ring2} className="absolute inset-5 rounded-full opacity-0" style={{ border: '1px dashed rgba(232,25,44,0.30)' }} />
          {[0,90,180,270].map((deg) => (
            <div key={deg} className="absolute" style={{ top:'50%', left:'50%', transform:`rotate(${deg}deg) translateX(66px) translateY(-50%)` }}>
              <div className="w-2.5 h-px" style={{ background:'#e8192c', boxShadow:'0 0 6px #e8192c' }} />
            </div>
          ))}
          <div className="ll-brand opacity-0 text-center">
            <div className="font-orbitron font-black text-2xl tracking-widest text-white">AX</div>
          </div>
        </div>
        {/* Brand */}
        <div className="ll-brand opacity-0 text-center">
          <div className="font-orbitron font-black text-4xl tracking-[0.28em] text-white">AEROX</div>
          <div className="font-mono-tech text-xs tracking-[0.65em] mt-1.5" style={{ color:'#e8192c' }}>INFRA</div>
        </div>
        {/* Boot lines */}
        <div className="flex flex-col gap-1.5 w-72">
          {BOOT.map((line, i) => (
            <div key={i} ref={(el) => { if (el) linesRef.current[i] = el; }} className="flex items-center gap-2 opacity-0">
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background:'#e8192c', boxShadow:'0 0 6px #e8192c' }} />
              <span className="font-mono-tech text-[10px] tracking-wider" style={{ color:'rgba(160,174,192,0.65)' }}>{line}</span>
            </div>
          ))}
        </div>
        {/* Progress */}
        <div className="w-72 flex flex-col gap-2">
          <div className="h-px rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.06)' }}>
            <div ref={barRef} className="h-full w-0 rounded-full" style={{ background:'linear-gradient(90deg,#e8192c,#ff6677)', boxShadow:'0 0 12px rgba(232,25,44,0.8)' }} />
          </div>
          <div className="flex justify-between">
            <span className="font-mono-tech text-[10px]" style={{ color:'rgba(136,153,170,0.45)' }}>SYSTEM READY</span>
            <span className="font-mono-tech text-[10px]" style={{ color:'#e8192c' }}><span ref={percentRef}>0</span>%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
