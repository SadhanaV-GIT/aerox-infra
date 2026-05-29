import { motion } from 'framer-motion';
import useDarkMode from '../hooks/useDarkMode';

export default function DarkModeToggle() {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900/70 text-white shadow-glow transition hover:border-blue-500"
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle dark mode"
    >
      {darkMode ? '☾' : '☀️'}
    </motion.button>
  );
}
