import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('green'); // 'green' | 'purple'

  const toggleTheme = () => {
    setTheme(prev => (prev === 'green' ? 'purple' : 'green'));
  };

  useEffect(() => {
    document.documentElement.classList.remove('theme-green', 'theme-purple');
    document.documentElement.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isPurple: theme === 'purple' }}>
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
