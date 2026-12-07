import React, { createContext, useContext, useState, useEffect } from 'react';

export const PALETTES = [
  {
    id: 'p1',
    name: 'Paleta 1 · Botánica & Tierra',
    shortName: '01 · Botánica',
    swatches: ['#4A8E6D', '#D2B65B', '#BF3D3D', '#F1E7D5'],
  },
  {
    id: 'p2',
    name: 'Paleta 2 · Teal & Menta',
    shortName: '02 · Teal & Menta',
    swatches: ['#005D4B', '#A8E6CE', '#D9BF77', '#B94E48'],
  },
  {
    id: 'p3',
    name: 'Paleta 3 · Azul & Amarillo',
    shortName: '03 · Azul & Amarillo',
    swatches: ['#2D4B8C', '#F1C40F', '#E67E22', '#2ECC71'],
  },
];

const ThemeContext = createContext({
  palette: 'p1',
  setPalette: () => {},
  palettes: PALETTES,
});

export function ThemeProvider({ children }) {
  const [palette, setPalette] = useState(() => {
    const saved = localStorage.getItem('hombros_editorial_palette');
    return ['p1', 'p2', 'p3'].includes(saved) ? saved : 'p1';
  });

  useEffect(() => {
    localStorage.setItem('hombros_editorial_palette', palette);
    document.documentElement.setAttribute('data-palette', palette);
  }, [palette]);

  return (
    <ThemeContext.Provider
      value={{
        palette,
        setPalette,
        palettes: PALETTES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
