import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('noir'); // 'noir' (Red Noir) | 'crimson'

  const toggleTheme = () => {
    setTheme(prev => (prev === 'noir' ? 'crimson' : 'noir'));
  };

  useEffect(() => {
    document.documentElement.classList.remove('theme-noir', 'theme-crimson', 'theme-green', 'theme-purple');
    document.documentElement.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      toggleTheme, 
      isNoir: true, // Red Noir is default
      accentColor: '#ef233c',
      accentGlow: 'rgba(239, 35, 60, 0.5)'
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

