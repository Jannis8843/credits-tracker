export interface ColorTheme {
  id: string;
  name: string;
  colors: {
    primary: string;
    primaryForeground: string;
    accent: string;
    accentForeground: string;
  };
  darkColors: {
    primary: string;
    primaryForeground: string;
    accent: string;
    accentForeground: string;
  };
}

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'purple',
    name: 'Violett',
    colors: {
      primary: '243 75% 58%',
      primaryForeground: '225 100% 96%',
      accent: '250 100% 97%',
      accentForeground: '258 89% 66%',
    },
    darkColors: {
      primary: '234 89% 73%',
      primaryForeground: '243 47% 20%',
      accent: '261 72% 22%',
      accentForeground: '255 91% 76%',
    },
  },
  {
    id: 'blue',
    name: 'Blau',
    colors: {
      primary: '221 83% 53%',
      primaryForeground: '210 100% 98%',
      accent: '214 100% 97%',
      accentForeground: '221 83% 53%',
    },
    darkColors: {
      primary: '217 91% 70%',
      primaryForeground: '221 47% 15%',
      accent: '221 72% 20%',
      accentForeground: '217 91% 75%',
    },
  },
  {
    id: 'teal',
    name: 'Türkis',
    colors: {
      primary: '173 80% 40%',
      primaryForeground: '173 100% 98%',
      accent: '173 100% 95%',
      accentForeground: '173 80% 35%',
    },
    darkColors: {
      primary: '173 80% 55%',
      primaryForeground: '173 50% 12%',
      accent: '173 60% 18%',
      accentForeground: '173 80% 65%',
    },
  },
  {
    id: 'green',
    name: 'Grün',
    colors: {
      primary: '142 71% 45%',
      primaryForeground: '142 100% 98%',
      accent: '142 100% 95%',
      accentForeground: '142 71% 40%',
    },
    darkColors: {
      primary: '142 71% 55%',
      primaryForeground: '142 50% 12%',
      accent: '142 60% 18%',
      accentForeground: '142 71% 65%',
    },
  },
  {
    id: 'orange',
    name: 'Orange',
    colors: {
      primary: '25 95% 53%',
      primaryForeground: '25 100% 98%',
      accent: '25 100% 95%',
      accentForeground: '25 95% 45%',
    },
    darkColors: {
      primary: '25 95% 60%',
      primaryForeground: '25 50% 12%',
      accent: '25 60% 18%',
      accentForeground: '25 95% 70%',
    },
  },
  {
    id: 'rose',
    name: 'Rosa',
    colors: {
      primary: '346 77% 50%',
      primaryForeground: '346 100% 98%',
      accent: '346 100% 96%',
      accentForeground: '346 77% 45%',
    },
    darkColors: {
      primary: '346 77% 60%',
      primaryForeground: '346 50% 12%',
      accent: '346 60% 18%',
      accentForeground: '346 77% 70%',
    },
  },
  {
    id: 'amber',
    name: 'Bernstein',
    colors: {
      primary: '38 92% 50%',
      primaryForeground: '38 100% 98%',
      accent: '38 100% 95%',
      accentForeground: '38 92% 42%',
    },
    darkColors: {
      primary: '38 92% 55%',
      primaryForeground: '38 50% 12%',
      accent: '38 60% 18%',
      accentForeground: '38 92% 65%',
    },
  },
  {
    id: 'slate',
    name: 'Schiefer',
    colors: {
      primary: '215 25% 40%',
      primaryForeground: '210 40% 98%',
      accent: '214 32% 91%',
      accentForeground: '215 25% 35%',
    },
    darkColors: {
      primary: '215 20% 65%',
      primaryForeground: '222 47% 11%',
      accent: '215 20% 20%',
      accentForeground: '215 20% 75%',
    },
  },
];

export const DEFAULT_COLOR_THEME = 'purple';
