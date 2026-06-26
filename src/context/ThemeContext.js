import React, { createContext, useContext, useMemo, useState } from 'react';
import { colors } from '../constants/theme';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);

  const theme = useMemo(() => {
    const mode = isDark ? colors.dark : colors.light;
    return {
      isDark,
      toggleTheme: () => setIsDark((prev) => !prev),
      colors: {
        ...colors,
        ...mode,
        primary: colors.primary,
        primaryDark: colors.primaryDark,
        primaryLight: colors.primaryLight,
      },
    };
  }, [isDark]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
