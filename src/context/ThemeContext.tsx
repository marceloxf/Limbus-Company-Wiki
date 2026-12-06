import React, { createContext, useContext, useState, useMemo } from 'react';
import { darkColors, lightColors, AppColors } from '../theme/colors';
import { createTypography, FontScale } from '../theme/typography';
import { spacing, radius, Spacing, Radius } from '../theme/spacing';

interface ThemeContextData {
  colors: AppColors;
  typography: ReturnType<typeof createTypography>;
  spacing: Spacing;
  radius: Radius;
  isDark: boolean;
  toggleTheme: () => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
}

const ThemeContext = createContext<ThemeContextData | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const [fontScale, setFontScale] = useState<FontScale>('normal');

  const toggleTheme = () => setIsDark((prev) => !prev);

  const value = useMemo(
    () => ({
      colors: isDark ? darkColors : lightColors,
      typography: createTypography(fontScale),
      spacing,
      radius,
      isDark,
      toggleTheme,
      fontScale,
      setFontScale,
    }),
    [isDark, fontScale]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return context;
};
