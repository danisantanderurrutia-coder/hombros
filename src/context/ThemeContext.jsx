import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  palette: 'botanica',
  academicMode: 'cipe',
  isCipe: true,
  setAcademicMode: () => {},
  toggleAcademicMode: () => {},
});

function getInitialAcademicMode() {
  if (typeof window === 'undefined') return 'cipe';
  const hash = window.location.hash || '';
  const search = window.location.search || '';
  if (hash.includes('mode=standard') || search.includes('mode=standard')) {
    return 'standard';
  }
  if (hash.includes('mode=cipe') || search.includes('mode=cipe') || hash.startsWith('#/cipe')) {
    return 'cipe';
  }
  const saved = localStorage.getItem('hombros_academic_mode');
  return saved === 'standard' ? 'standard' : 'cipe';
}

export function ThemeProvider({ children }) {
  const [academicMode, setAcademicModeState] = useState(getInitialAcademicMode);

  const setAcademicMode = (mode) => {
    const next = mode === 'cipe' ? 'cipe' : 'standard';
    setAcademicModeState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hombros_academic_mode', next);
    }
  };

  const toggleAcademicMode = () => {
    setAcademicMode(academicMode === 'cipe' ? 'standard' : 'cipe');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', 'botanica');
    document.documentElement.setAttribute('data-mode', academicMode);
  }, [academicMode]);

  return (
    <ThemeContext.Provider
      value={{
        palette: 'botanica',
        academicMode,
        isCipe: academicMode === 'cipe',
        setAcademicMode,
        toggleAcademicMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
