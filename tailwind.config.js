/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'Orbitron', 'system-ui', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      colors: {
        navy:   { DEFAULT: '#08090f', 800: '#0d0f1a', 700: '#12141f', 600: '#1a1c2e' },
        red:    { DEFAULT: '#e8192c', 400: '#ff3347', 300: '#ff6677', glow: '#c0001a', dark: '#8b0010' },
        silver: { DEFAULT: '#a0aec0', light: '#cbd5e0', dark: '#4a5568' },
        metal:  { DEFAULT: '#8899aa', light: '#aabbcc', dark: '#445566' },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(232,25,44,0.28) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 85% 80%, rgba(232,25,44,0.10) 0%, transparent 50%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
      },
      boxShadow: {
        'neon-red':  '0 0 20px rgba(232,25,44,0.55), 0 0 60px rgba(232,25,44,0.20)',
        'neon-red-lg': '0 0 40px rgba(232,25,44,0.6), 0 0 100px rgba(232,25,44,0.25)',
        'glass':     '0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
        'card-hover':'0 20px 60px rgba(232,25,44,0.25), 0 0 0 1px rgba(232,25,44,0.18)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 9s ease-in-out infinite',
        'pulse-red':   'pulseRed 2.5s ease-in-out infinite',
        'spin-slow':   'spin 22s linear infinite',
        'spin-reverse':'spinReverse 16s linear infinite',
        'marquee':     'marquee 32s linear infinite',
        'beam':        'beam 4s ease-in-out infinite',
      },
      keyframes: {
        float:       { '0%,100%': { transform: 'translateY(0px)' },   '50%': { transform: 'translateY(-18px)' } },
        pulseRed:    { '0%,100%': { boxShadow: '0 0 20px rgba(232,25,44,0.4)' }, '50%': { boxShadow: '0 0 50px rgba(232,25,44,0.85), 0 0 90px rgba(232,25,44,0.3)' } },
        spinReverse: { '0%': { transform: 'rotate(360deg)' }, '100%': { transform: 'rotate(0deg)' } },
        marquee:     { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        beam:        { '0%,100%': { opacity: '0.3', transform: 'scaleX(0.8)' }, '50%': { opacity: '1', transform: 'scaleX(1)' } },
      },
    },
  },
  plugins: [],
};
