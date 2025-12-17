import React, {createContext, useContext, useEffect, useState, ReactNode} from 'react';
import {Appearance} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ColorScheme = 'light' | 'dark';

export const lightColors = {
  background: '#ffffff',
  surface: '#f5f5f5',
  card: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#666666',
  textTertiary: '#999999',
  border: '#e0e0e0',
  searchBg: '#f5f5f5',
  favoriteButton: '#f0f0f0',
  gradientStart: '#667eea',
  gradientEnd: '#764ba2',
};

export const darkColors = {
  background: '#121212', // No pure black - better for eyes
  surface: '#1e1e1e',
  card: '#252525', // Better contrast than pure black
  text: '#ffffff',
  textSecondary: '#b3b3b3',
  textTertiary: '#888888',
  border: '#333333',
  searchBg: '#2a2a2a',
  favoriteButton: '#2a2a2a',
  gradientStart: '#1a1a2e',
  gradientEnd: '#16213e',
};

type ThemeContextValue = {
  colorScheme: ColorScheme;
  colors: typeof lightColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = '@mealify_theme';

export function ThemeProvider({children}: {children: ReactNode}) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>('light');

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') {
          setColorScheme(stored);
        } else {
          const system = Appearance.getColorScheme();
          if (system === 'dark' || system === 'light') {
            setColorScheme(system);
          }
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  const toggleTheme = () => {
    setColorScheme(prev => {
      const next: ColorScheme = prev === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
      return next;
    });
  };

  const colors = colorScheme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{colorScheme, colors, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}


