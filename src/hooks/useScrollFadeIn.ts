import { useEffect, useState } from 'react';

export default function useScrollFadeIn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    const node = document.querySelector('.scroll-animate');
    if (node) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';
}
