import { useState, useEffect, useCallback, useMemo } from 'react';
import { format, startOfMonth, startOfDay, getDaysInMonth, differenceInDays } from 'date-fns';
import {
  AppState, 
  Profile,
  ProfileSettings,
  GlobalSettings,
  MonthlyData, 
  CreditEntry, 
  DEFAULT_PROFILE_SETTINGS,
  DEFAULT_GLOBAL_SETTINGS,
  createEmptyMonth,
  createDefaultProfile,
} from '@/types/credits';

const STORAGE_KEY = 'lovable-credits-tracker';

const getCurrentMonthKey = () => format(new Date(), 'yyyy-MM');

// Migration helper for old data format
interface LegacyAppState {
  settings: {
    monthlyQuota: number;
    dailyCredits: number;
    warningThreshold: number;
    theme: 'system' | 'light' | 'dark';
  };
  currentMonth: MonthlyData;
  archive: MonthlyData[];
}

const migrateFromLegacy = (legacy: LegacyAppState): AppState => {
  const defaultProfile = createDefaultProfile('Standard');
  defaultProfile.settings = {
    monthlyQuota: legacy.settings.monthlyQuota,
    dailyCredits: legacy.settings.dailyCredits,
    warningThreshold: legacy.settings.warningThreshold,
  };
  defaultProfile.currentMonth = legacy.currentMonth;
  defaultProfile.archive = legacy.archive;
  
  return {
    globalSettings: { 
      theme: legacy.settings.theme,
      colorTheme: 'purple',
    },
    profiles: [defaultProfile],
    activeProfileId: defaultProfile.id,
  };
};

const loadFromStorage = (): AppState | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Check if it's the legacy format (has settings.theme at root level)
      if (parsed.settings && 'theme' in parsed.settings && !parsed.profiles) {
        return migrateFromLegacy(parsed as LegacyAppState);
      }
      return parsed as AppState;
    }
  } catch (error) {
    console.error('Failed to load from storage:', error);
  }
  return null;
};

const saveToStorage = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save to storage:', error);
  }
};

const createInitialState = (): AppState => {
  const defaultProfile = createDefaultProfile('Standard');
  return {
    globalSettings: { ...DEFAULT_GLOBAL_SETTINGS },
    profiles: [defaultProfile],
    activeProfileId: defaultProfile.id,
  };
};

export const useCreditsStore = () => {
  const [state, setState] = useState<AppState>(() => {
    const stored = loadFromStorage();
    const currentMonthKey = getCurrentMonthKey();
    
    if (stored) {
      // Check if we need to archive last month for each profile
      const updatedProfiles = stored.profiles.map(profile => {
        if (profile.currentMonth.month !== currentMonthKey) {
          const newArchive = [...profile.archive];
          if (profile.currentMonth.entries.length > 0) {
            newArchive.push(profile.currentMonth);
          }
          return {
            ...profile,
            currentMonth: createEmptyMonth(currentMonthKey),
            archive: newArchive,
          };
        }
        return profile;
      });
      
      return {
        ...stored,
        profiles: updatedProfiles,
      };
    }
    
    return createInitialState();
  });

  // Persist to localStorage on every change
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // Get active profile
  const activeProfile = useMemo(() => {
    return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
  }, [state.profiles, state.activeProfileId]);

  // Calculate available credits for active profile
  const calculateAvailableCredits = useCallback(() => {
    const today = new Date();
    const todayStart = startOfDay(today);
    const monthStart = startOfMonth(today);
    const daysPassed = differenceInDays(today, monthStart) + 1;
    const daysInCurrentMonth = getDaysInMonth(today);
    const remainingDays = daysInCurrentMonth - daysPassed;
    
    const earnedCredits = daysPassed * activeProfile.settings.dailyCredits;
    const totalAvailable = Math.min(earnedCredits, activeProfile.settings.monthlyQuota);
    const used = activeProfile.currentMonth.totalUsed - activeProfile.currentMonth.totalCorrections;
    const remaining = totalAvailable - used;
    const percentage = activeProfile.settings.monthlyQuota > 0 
      ? (used / activeProfile.settings.monthlyQuota) * 100 
      : 0;
    
    // Calculate today's usage from entries
    const todayUsed = activeProfile.currentMonth.entries
      .filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= todayStart && entry.type === 'usage';
      })
      .reduce((sum, entry) => sum + entry.amount, 0);
    
    const todayCorrections = activeProfile.currentMonth.entries
      .filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= todayStart && entry.type === 'correction';
      })
      .reduce((sum, entry) => sum + entry.amount, 0);
    
    const todayNet = todayUsed - todayCorrections;
    const todayRemaining = Math.max(0, activeProfile.settings.dailyCredits - todayNet);
    
    return {
      totalAvailable,
      used,
      remaining,
      percentage,
      earnedCredits,
      daysPassed,
      remainingDays,
      daysInCurrentMonth,
      monthlyQuota: activeProfile.settings.monthlyQuota,
      dailyCredits: activeProfile.settings.dailyCredits,
      warningThreshold: activeProfile.settings.warningThreshold,
      isWarning: percentage >= activeProfile.settings.warningThreshold,
      todayRemaining,
      todayUsed: todayNet,
    };
  }, [activeProfile]);

  // Switch active profile
  const switchProfile = useCallback((profileId: string) => {
    setState(prev => ({
      ...prev,
      activeProfileId: profileId,
    }));
  }, []);

  // Add a new profile
  const addProfile = useCallback((name: string, icon: string, accentColor: string, settings?: Partial<ProfileSettings>) => {
    const newProfile = createDefaultProfile(name);
    newProfile.icon = icon;
    newProfile.accentColor = accentColor;
    if (settings) {
      newProfile.settings = { ...newProfile.settings, ...settings };
    }

    setState(prev => ({
      ...prev,
      profiles: [...prev.profiles, newProfile],
      activeProfileId: newProfile.id,
    }));

    return newProfile;
  }, []);

  // Update a profile
  const updateProfile = useCallback((profileId: string, updates: Partial<Pick<Profile, 'name' | 'icon' | 'accentColor' | 'settings'>>) => {
    setState(prev => ({
      ...prev,
      profiles: prev.profiles.map(p => 
        p.id === profileId 
          ? { 
              ...p, 
              ...updates,
              settings: updates.settings ? { ...p.settings, ...updates.settings } : p.settings,
            }
          : p
      ),
    }));
  }, []);

  // Delete a profile
  const deleteProfile = useCallback((profileId: string) => {
    setState(prev => {
      if (prev.profiles.length <= 1) return prev; // Don't delete last profile
      
      const newProfiles = prev.profiles.filter(p => p.id !== profileId);
      const newActiveId = prev.activeProfileId === profileId 
        ? newProfiles[0].id 
        : prev.activeProfileId;
      
      return {
        ...prev,
        profiles: newProfiles,
        activeProfileId: newActiveId,
      };
    });
  }, []);

  // Add a new entry to active profile
  const addEntry = useCallback((amount: number, type: 'usage' | 'correction', note?: string, date?: Date) => {
    const entry: CreditEntry = {
      id: crypto.randomUUID(),
      amount,
      type,
      note,
      date: (date || new Date()).toISOString(),
      createdAt: new Date().toISOString(),
    };

    setState(prev => ({
      ...prev,
      profiles: prev.profiles.map(p => {
        if (p.id !== prev.activeProfileId) return p;
        
        const newTotalUsed = type === 'usage' 
          ? p.currentMonth.totalUsed + amount 
          : p.currentMonth.totalUsed;
        const newTotalCorrections = type === 'correction' 
          ? p.currentMonth.totalCorrections + amount 
          : p.currentMonth.totalCorrections;

        return {
          ...p,
          currentMonth: {
            ...p.currentMonth,
            entries: [entry, ...p.currentMonth.entries],
            totalUsed: newTotalUsed,
            totalCorrections: newTotalCorrections,
          },
        };
      }),
    }));

    return entry;
  }, []);

  // Delete an entry from active profile
  const deleteEntry = useCallback((entryId: string) => {
    setState(prev => ({
      ...prev,
      profiles: prev.profiles.map(p => {
        if (p.id !== prev.activeProfileId) return p;
        
        const entry = p.currentMonth.entries.find(e => e.id === entryId);
        if (!entry) return p;

        const newTotalUsed = entry.type === 'usage' 
          ? p.currentMonth.totalUsed - entry.amount 
          : p.currentMonth.totalUsed;
        const newTotalCorrections = entry.type === 'correction' 
          ? p.currentMonth.totalCorrections - entry.amount 
          : p.currentMonth.totalCorrections;

        return {
          ...p,
          currentMonth: {
            ...p.currentMonth,
            entries: p.currentMonth.entries.filter(e => e.id !== entryId),
            totalUsed: newTotalUsed,
            totalCorrections: newTotalCorrections,
          },
        };
      }),
    }));
  }, []);

  // Update global settings
  const updateGlobalSettings = useCallback((newSettings: Partial<GlobalSettings>) => {
    setState(prev => ({
      ...prev,
      globalSettings: { ...prev.globalSettings, ...newSettings },
    }));
  }, []);

  // Update active profile settings
  const updateSettings = useCallback((newSettings: Partial<ProfileSettings & GlobalSettings>) => {
    const { theme, colorTheme, ...profileSettings } = newSettings as any;
    
    setState(prev => {
      let newState = { ...prev };
      
      // Handle global settings (theme and colorTheme)
      if (theme !== undefined || colorTheme !== undefined) {
        newState.globalSettings = { 
          ...newState.globalSettings,
          ...(theme !== undefined && { theme }),
          ...(colorTheme !== undefined && { colorTheme }),
        };
      }
      
      // Handle profile-specific settings (monthlyQuota, dailyCredits, warningThreshold)
      if (Object.keys(profileSettings).length > 0) {
        newState.profiles = prev.profiles.map(p => 
          p.id === prev.activeProfileId
            ? { ...p, settings: { ...p.settings, ...profileSettings } }
            : p
        );
      }
      
      return newState;
    });
  }, []);

  // Export data
  const exportData = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  // Import data
  const importData = useCallback((jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      // Check if legacy format
      if (data.settings && 'theme' in data.settings && !data.profiles) {
        setState(migrateFromLegacy(data as LegacyAppState));
        return true;
      }
      if (data.globalSettings && data.profiles && data.activeProfileId) {
        setState(data as AppState);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  // Clear all data
  const clearAllData = useCallback(() => {
    setState(createInitialState());
  }, []);

  // Backward compatibility: create a settings object that combines global and profile settings
  const combinedSettings = useMemo(() => ({
    ...activeProfile.settings,
    theme: state.globalSettings.theme,
    colorTheme: state.globalSettings.colorTheme || 'purple',
  }), [activeProfile.settings, state.globalSettings.theme, state.globalSettings.colorTheme]);

  return {
    state,
    activeProfile,
    profiles: state.profiles,
    stats: calculateAvailableCredits(),
    settings: combinedSettings,
    switchProfile,
    addProfile,
    updateProfile,
    deleteProfile,
    addEntry,
    deleteEntry,
    updateSettings,
    updateGlobalSettings,
    exportData,
    importData,
    clearAllData,
  };
};
