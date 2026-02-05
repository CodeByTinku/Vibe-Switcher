import React, { createContext, useContext, useEffect, useState } from 'react';
import { themes } from '../constants/themes';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Load initial theme from localStorage or default to 'calm'
  const [currentTheme, setCurrentTheme] = useState(() => {
    const savedTheme = localStorage.getItem('vibe-theme');
    return themes[savedTheme] ? savedTheme : 'calm';
  });

  // Function to apply theme properties to CSS variables
  const applyTheme = (themeId) => {
    const theme = themes[themeId];
    if (!theme) return;

    const root = document.documentElement;
    Object.entries(theme.properties).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  };

  useEffect(() => {
    applyTheme(currentTheme);
    localStorage.setItem('vibe-theme', currentTheme);
  }, [currentTheme]);

  // Expose theme data and setter
  const value = {
    currentTheme,
    setTheme: setCurrentTheme,
    availableThemes: Object.values(themes),
    activeThemeData: themes[currentTheme]
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
