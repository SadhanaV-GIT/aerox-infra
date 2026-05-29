import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Equipment from './pages/Equipment';
import Industries from './pages/Industries';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import LoadingScreen from './components/LoadingScreen';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const cursorDot  = useRef<HTMLDivElement>(null);
  const cursorRing = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;

    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => node.tagName === 'INPUT' || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT',
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Scroll progress bar
    const updateProgress = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.width = `${(scrolled / total) * 100}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Custom cursor — only on desktop pointer devices, never blocks inputs
    let moveCursor: ((e: MouseEvent) => void) | null = null;
    const isPointer = window.matchMedia('(pointer: fine)').matches;

    if (isPointer) {
      moveCursor = (e: MouseEvent) => {
        if (cursorDot.current)
          gsap.to(cursorDot.current,  { x: e.clientX - 4,  y: e.clientY - 4,  duration: 0.1  });
        if (cursorRing.current)
          gsap.to(cursorRing.current, { x: e.clientX - 18, y: e.clientY - 18, duration: 0.15 });
      };
      window.addEventListener('mousemove', moveCursor);

      // Hover ring effect only on links and buttons — NOT inputs/textareas
      const onEnter = () => cursorRing.current?.classList.add('hovering');
      const onLeave = () => cursorRing.current?.classList.remove('hovering');
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    }

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', updateProgress);
      if (moveCursor) window.removeEventListener('mousemove', moveCursor);
    };
  }, [loading]);

  if (loading) return <LoadingScreen />;

  return (
    <BrowserRouter>
      {/* Cursor elements — pointer-events: none in CSS, purely decorative */}
      <div ref={cursorDot}  className="cursor-dot"  aria-hidden="true" style={{ pointerEvents: 'none' }} />
      <div ref={cursorRing} className="cursor-ring" aria-hidden="true" style={{ pointerEvents: 'none' }} />
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/about"      element={<About />} />
        <Route path="/services"   element={<Services />} />
        <Route path="/equipment"  element={<Equipment />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/projects"   element={<Projects />} />
        <Route path="/gallery"    element={<Gallery />} />
        <Route path="/careers"    element={<Careers />} />
        <Route path="/contact"    element={<Contact />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
