import React, { createContext, useCallback, useContext, useState, useMemo, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkColors, lightColors, AppColors } from '../theme/colors';
import { createTypography, FontScale } from '../theme/typography';
import { spacing, radius, Spacing, Radius } from '../theme/spacing';
import { Language, TranslationKey, translations } from '../i18n/translations';

const PREFERENCES_KEY = '@limbus_gallery:preferences';

interface StoredPreferences {
  isDark?: boolean;
  fontScale?: FontScale;
  language?: Language;
  notificationsEnabled?: boolean;
  alwaysShowSinLabels?: boolean;
}


interface ThemeContextData {
  colors: AppColors;
  typography: ReturnType<typeof createTypography>;
  spacing: Spacing;
  radius: Radius;
  isDark: boolean;
  toggleTheme: () => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  t: (key: TranslationKey) => string;
  alwaysShowSinLabels: boolean;
  setAlwaysShowSinLabels: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextData | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [language, setLanguage] = useState<Language>('pt');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [alwaysShowSinLabels, setAlwaysShowSinLabels] = useState(false);

  useEffect(() => {
    async function loadPreferences() {
      try {
        const raw = await AsyncStorage.getItem(PREFERENCES_KEY);
        if (raw) {
          const saved: StoredPreferences = JSON.parse(raw);
          if (typeof saved.isDark === 'boolean') setIsDark(saved.isDark);
          if (saved.fontScale) setFontScale(saved.fontScale);
          if (saved.language) setLanguage(saved.language);
          if (typeof saved.notificationsEnabled === 'boolean') {
            setNotificationsEnabled(saved.notificationsEnabled);
          }
          if (typeof saved.alwaysShowSinLabels === 'boolean') {
          setAlwaysShowSinLabels(saved.alwaysShowSinLabels);
          }
        }
      } catch {
      } finally {
        setIsLoaded(true);
      }
    }
    loadPreferences();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const dataToSave: StoredPreferences = {
      isDark,
      fontScale,
      language,
      notificationsEnabled,
      alwaysShowSinLabels,
    };

    AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(dataToSave)).catch(() => { });
  }, [isLoaded, isDark, fontScale, language, notificationsEnabled,  alwaysShowSinLabels]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[language][key],
    [language]
  );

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
      language,
      setLanguage,
      notificationsEnabled,
      setNotificationsEnabled,
      t,
      alwaysShowSinLabels,
      setAlwaysShowSinLabels,
    }),
    [
      isDark,
      fontScale,
      language,
      notificationsEnabled,
      toggleTheme,
      t,
      alwaysShowSinLabels,
    ]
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
