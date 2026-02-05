import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import MoodSelector from './components/MoodSelector';
import DemoSection from './components/DemoSection';
import { Shuffle } from 'lucide-react';
import { motion } from 'framer-motion';

const Content = () => {
  const { setTheme, availableThemes } = useTheme();

  const handleShuffle = () => {
    const randomTheme = availableThemes[Math.floor(Math.random() * availableThemes.length)];
    setTheme(randomTheme.id);
  };

  return (
    <div className="min-h-screen transition-colors duration-500">
      <header className="p-8 text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Vibe Switcher
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl opacity-80"
        >
          Your emotions, your interface.
        </motion.p>
      </header>

      <main>
        <MoodSelector />
        
        <div className="flex justify-center my-8">
          <button 
            onClick={handleShuffle}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] font-bold hover:scale-105 transition-transform"
          >
            <Shuffle size={20} />
            Shuffle Vibe
          </button>
        </div>

        <DemoSection />
      </main>

      <footer className="p-8 text-center opacity-60 text-sm">
        <p>© 2026 Vibe Switcher. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
}

export default App;
