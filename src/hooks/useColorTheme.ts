import { useEffect } from 'react';
import { COLOR_THEMES, ColorTheme } from '@/types/colorThemes';

export const useColorTheme = (themeId: string, isDarkMode: boolean) => {
  useEffect(() => {
    const theme = COLOR_THEMES.find(t => t.id === themeId) || COLOR_THEMES[0];
    const colors = isDarkMode ? theme.darkColors : theme.colors;
    const root = document.documentElement;

    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', colors.primaryForeground);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.accentForeground);
    
    // Also update ring color to match primary
    root.style.setProperty('--ring', colors.primary);
    
    // Update chart colors based on theme
    root.style.setProperty('--chart-1', colors.primary);
    root.style.setProperty('--chart-4', colors.primary);
    
    // Update sidebar colors
    root.style.setProperty('--sidebar-primary', colors.primary);
    root.style.setProperty('--sidebar-primary-foreground', colors.primaryForeground);
    root.style.setProperty('--sidebar-accent', colors.accentForeground);
    root.style.setProperty('--sidebar-ring', colors.primary);
  }, [themeId, isDarkMode]);
};

export const getThemeById = (themeId: string): ColorTheme => {
  return COLOR_THEMES.find(t => t.id === themeId) || COLOR_THEMES[0];
};
