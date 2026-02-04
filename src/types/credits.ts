export interface CreditEntry {
  id: string;
  amount: number;
  type: 'usage' | 'correction';
  note?: string;
  date: string; // ISO string
  createdAt: string; // ISO string
}

export interface MonthlyData {
  month: string; // Format: "YYYY-MM"
  entries: CreditEntry[];
  totalUsed: number;
  totalCorrections: number;
}

export interface ProfileSettings {
  monthlyQuota: number;
  dailyCredits: number;
  warningThreshold: number; // Percentage (e.g., 80)
}

export interface Profile {
  id: string;
  name: string;
  icon: string; // Emoji or icon name
  accentColor: string; // HSL color string
  settings: ProfileSettings;
  currentMonth: MonthlyData;
  archive: MonthlyData[];
  createdAt: string;
}

export interface GlobalSettings {
  theme: 'system' | 'light' | 'dark';
  colorTheme: string;
}

export interface AppState {
  globalSettings: GlobalSettings;
  profiles: Profile[];
  activeProfileId: string;
}

// Legacy Settings type for backward compatibility
export interface Settings extends ProfileSettings {
  theme: 'system' | 'light' | 'dark';
  colorTheme: string;
}

export const DEFAULT_PROFILE_SETTINGS: ProfileSettings = {
  monthlyQuota: 1000,
  dailyCredits: 35,
  warningThreshold: 80,
};

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  theme: 'system',
  colorTheme: 'purple',
};

export const DEFAULT_SETTINGS: Settings = {
  ...DEFAULT_PROFILE_SETTINGS,
  theme: 'system',
  colorTheme: 'purple',
};

export const PROFILE_COLORS = [
  'hsl(262, 83%, 58%)', // Purple (default)
  'hsl(221, 83%, 53%)', // Blue
  'hsl(142, 71%, 45%)', // Green
  'hsl(25, 95%, 53%)',  // Orange
  'hsl(346, 77%, 50%)', // Pink
  'hsl(47, 96%, 53%)',  // Yellow
  'hsl(173, 80%, 40%)', // Teal
  'hsl(280, 68%, 60%)', // Violet
];

export const PROFILE_ICONS = [
  'bot', 'briefcase', 'target', 'zap', 'sparkles', 'palette', 'bar-chart-3', 'rocket',
  'gem', 'star', 'flame', 'lightbulb', 'cpu', 'globe', 'heart', 'crown',
] as const;

export type ProfileIconName = typeof PROFILE_ICONS[number];

export const createEmptyMonth = (month: string): MonthlyData => ({
  month,
  entries: [],
  totalUsed: 0,
  totalCorrections: 0,
});

export const createDefaultProfile = (name: string = 'Standard'): Profile => ({
  id: crypto.randomUUID(),
  name,
  icon: 'bot',
  accentColor: PROFILE_COLORS[0],
  settings: { ...DEFAULT_PROFILE_SETTINGS },
  currentMonth: createEmptyMonth(new Date().toISOString().slice(0, 7)),
  archive: [],
  createdAt: new Date().toISOString(),
});
