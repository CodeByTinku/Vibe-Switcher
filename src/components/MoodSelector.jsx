import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';

const MoodSelector = () => {
  const { availableThemes, currentTheme, setTheme } = useTheme();

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="flex items-center gap-3 text-2xl font-bold">
        <Palette className="w-8 h-8" />
        <span>Select Your Vibe</span>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4">
        {availableThemes.map((theme) => {
          const isActive = currentTheme === theme.id;
          
          return (
            <motion.button
              key={theme.id}
              onClick={() => setTheme(theme.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                relative px-6 py-4 rounded-xl flex flex-col items-center gap-2 border-2 transition-all duration-300
                ${isActive 
                  ? 'border-[var(--color-text)] bg-[var(--color-primary)] text-[var(--color-bg)]' 
                  : 'border-[var(--color-secondary)] hover:border-[var(--color-primary)] bg-transparent'
                }
              `}
              style={{
                 boxShadow: isActive ? '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' : 'none'
              }}
            >
              <span className="text-2xl">{theme.name.split(' ')[1]}</span>
              <span className="font-medium text-sm">{theme.name.split(' ')[0]}</span>
              
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute -bottom-2 w-2 h-2 rounded-full bg-[var(--color-text)]"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default MoodSelector;
