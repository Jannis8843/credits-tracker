import { useState, useEffect } from 'react';
import { useCreditsStore } from '@/hooks/useCreditsStore';
import { useTheme } from '@/hooks/useTheme';
import { useColorTheme } from '@/hooks/useColorTheme';
import { BottomNav, View } from '@/components/BottomNav';
import { DashboardView } from '@/components/DashboardView';
import { HistoryView } from '@/components/HistoryView';
import { ArchiveView } from '@/components/ArchiveView';
import { SettingsView } from '@/components/SettingsView';
import { AddEntryDialog } from '@/components/AddEntryDialog';
import { ProfileSelector } from '@/components/ProfileSelector';
import { ProfileManagerDialog } from '@/components/ProfileManagerDialog';
import { LanguageOnboardingDialog } from '@/components/LanguageOnboardingDialog';

const Index = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [addEntryType, setAddEntryType] = useState<'usage' | 'correction'>('usage');
  const [showProfileManager, setShowProfileManager] = useState(false);

  const {
    activeProfile,
    profiles,
    stats,
    settings,
    switchProfile,
    addProfile,
    updateProfile,
    deleteProfile,
    addEntry,
    deleteEntry,
    updateSettings,
    exportData,
    importData,
    clearAllData,
  } = useCreditsStore();

  // Apply theme
  useTheme(settings.theme);
  
  // Detect if dark mode is active
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  useEffect(() => {
    const checkDarkMode = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };
    
    checkDarkMode();
    
    // Watch for class changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });
    
    return () => observer.disconnect();
  }, []);
  
  // Apply color theme
  useColorTheme(settings.colorTheme, isDarkMode);

  const handleOpenAddEntry = (initialType: 'usage' | 'correction' = 'usage') => {
    setAddEntryType(initialType);
    setShowAddEntry(true);
  };

  const handleAddEntry = (amount: number, type: 'usage' | 'correction', note?: string) => {
    addEntry(amount, type, note);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            stats={stats} 
            onAddEntry={handleOpenAddEntry}
            profileSelector={
              <ProfileSelector
                profiles={profiles}
                activeProfile={activeProfile}
                onSwitchProfile={switchProfile}
                onManageProfiles={() => setShowProfileManager(true)}
              />
            }
          />
        );
      case 'history':
        return (
          <HistoryView 
            entries={activeProfile.currentMonth.entries}
            onDeleteEntry={deleteEntry}
          />
        );
      case 'archive':
        return (
          <ArchiveView 
            archive={activeProfile.archive}
            settings={settings}
          />
        );
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            onUpdateSettings={updateSettings}
            onExport={exportData}
            onImport={importData}
            onClearData={clearAllData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 relative overflow-hidden">
      {/* Ambient background layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent-foreground/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-radial from-primary/3 to-transparent rounded-full blur-3xl" />
      </div>
      
      <main className="relative z-10 mx-auto max-w-lg">
        {renderView()}
      </main>

      <BottomNav 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />

      <AddEntryDialog
        isOpen={showAddEntry}
        onClose={() => setShowAddEntry(false)}
        onSubmit={handleAddEntry}
        initialType={addEntryType}
      />

      <ProfileManagerDialog
        isOpen={showProfileManager}
        onClose={() => setShowProfileManager(false)}
        profiles={profiles}
        activeProfile={activeProfile}
        onAddProfile={addProfile}
        onUpdateProfile={updateProfile}
        onDeleteProfile={deleteProfile}
        onSwitchProfile={switchProfile}
      />

      <LanguageOnboardingDialog />
    </div>
  );
};

export default Index;
