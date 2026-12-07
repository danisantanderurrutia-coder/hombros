import React, { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext({
  palette: 'botanica',
});

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', 'botanica');
  }, []);

  return (
    <ThemeContext.Provider value={{ palette: 'botanica' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
