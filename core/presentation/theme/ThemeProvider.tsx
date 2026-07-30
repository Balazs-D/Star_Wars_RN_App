import React, { createContext, use } from 'react';
import { useWindowDimensions } from 'react-native';
import { createLightTheme } from './light';
import { type Theme } from './types';

const ThemeContext = createContext<Theme | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { width } = useWindowDimensions();

  const theme = createLightTheme(width);

  return (
    <ThemeContext value={theme}>
     {children}
    </ThemeContext>
  );
};

export const useTheme = () => {
  const context = use(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
