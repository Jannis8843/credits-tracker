import { useState } from 'react';
import { 
  Moon, 
  Sun, 
  Monitor, 
  Download, 
  Upload, 
  Trash2, 
  AlertTriangle,
  Save,
  Check,
  Palette,
  Globe
} from 'lucide-react';
import { Settings } from '@/types/credits';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ColorThemeSelector } from '@/components/ColorThemeSelector';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/i18n/translations';
import { GermanFlagIcon, BritishFlagIcon } from '@/components/FlagIcons';

interface SettingsViewProps {
  settings: Settings;
  onUpdateSettings: (settings: Partial<Settings>) => void;
  onExport: () => string;
  onImport: (data: string) => boolean;
  onClearData: () => void;
}

const themeOptions = [
  { id: 'system', labelKey: 'system' as const, icon: Monitor },
  { id: 'light', labelKey: 'light' as const, icon: Sun },
  { id: 'dark', labelKey: 'dark' as const, icon: Moon },
];

const languageOptions: { id: Language; labelKey: 'german' | 'english'; FlagIcon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'de', labelKey: 'german', FlagIcon: GermanFlagIcon },
  { id: 'en', labelKey: 'english', FlagIcon: BritishFlagIcon },
];

export const SettingsView = ({
  settings,
  onUpdateSettings,
  onExport,
  onImport,
  onClearData,
}: SettingsViewProps) => {
  const { t, language, setLanguage } = useLanguage();
  const [localSettings, setLocalSettings] = useState(settings);
  // String states for number inputs to allow empty intermediate values
  const [monthlyQuotaInput, setMonthlyQuotaInput] = useState(String(settings.monthlyQuota));
  const [dailyCreditsInput, setDailyCreditsInput] = useState(String(settings.dailyCredits));
  const [warningThresholdInput, setWarningThresholdInput] = useState(String(settings.warningThreshold));
  const [hasChanges, setHasChanges] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importData, setImportData] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [importSuccess, setImportSuccess] = useState<boolean | null>(null);

  const handleNumberInputChange = (
    setter: (value: string) => void,
    key: keyof Settings,
    value: string
  ) => {
    setter(value);
    const numValue = parseInt(value);
    if (!isNaN(numValue) && numValue > 0) {
      setLocalSettings(prev => ({ ...prev, [key]: numValue }));
    }
    setHasChanges(true);
  };

  const handleSettingChange = (key: keyof Settings, value: number | string) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
    
    // Immediately apply theme changes
    if (key === 'theme') {
      onUpdateSettings({ theme: value as Settings['theme'] });
      setHasChanges(false);
    }
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setHasChanges(false);
  };

  const handleExport = () => {
    const data = onExport();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lovable-credits-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const success = onImport(importData);
    setImportSuccess(success);
    if (success) {
      setShowImport(false);
      setImportData('');
      setTimeout(() => setImportSuccess(null), 2000);
    }
  };

  const handleClear = () => {
    onClearData();
    setShowClearConfirm(false);
  };

  return (
    <div className="flex flex-col gap-4 p-4 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{t('settings')}</h1>

      {/* Credit Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>{t('creditConfig')}</CardTitle>
          <CardDescription>
            {t('creditConfigDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="monthlyQuota">{t('monthlyQuota')}</Label>
            <Input
              id="monthlyQuota"
              type="number"
              min="1"
              inputMode="numeric"
              value={monthlyQuotaInput}
              onChange={(e) => handleNumberInputChange(setMonthlyQuotaInput, 'monthlyQuota', e.target.value)}
              onBlur={() => {
                const num = parseInt(monthlyQuotaInput);
                if (isNaN(num) || num < 1) {
                  setMonthlyQuotaInput(String(localSettings.monthlyQuota));
                }
              }}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="dailyCredits">{t('dailyCredits')}</Label>
            <Input
              id="dailyCredits"
              type="number"
              min="1"
              inputMode="numeric"
              value={dailyCreditsInput}
              onChange={(e) => handleNumberInputChange(setDailyCreditsInput, 'dailyCredits', e.target.value)}
              onBlur={() => {
                const num = parseInt(dailyCreditsInput);
                if (isNaN(num) || num < 1) {
                  setDailyCreditsInput(String(localSettings.dailyCredits));
                }
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="warningThreshold">{t('warningThreshold')}</Label>
            <Input
              id="warningThreshold"
              type="number"
              min="1"
              max="100"
              inputMode="numeric"
              value={warningThresholdInput}
              onChange={(e) => handleNumberInputChange(setWarningThresholdInput, 'warningThreshold', e.target.value)}
              onBlur={() => {
                const num = parseInt(warningThresholdInput);
                if (isNaN(num) || num < 1 || num > 100) {
                  setWarningThresholdInput(String(localSettings.warningThreshold));
                }
              }}
            />
            <p className="text-xs text-muted-foreground">
              {t('warningThresholdDesc', { threshold: localSettings.warningThreshold.toString() })}
            </p>
          </div>

          {hasChanges && (
            <Button onClick={handleSave} className="w-full gap-2">
              <Save className="h-4 w-4" />
              {t('saveChanges')}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Language */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {t('language')}
          </CardTitle>
          <CardDescription>
            {t('languageDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {languageOptions.map(({ id, labelKey, FlagIcon }) => (
              <button
                key={id}
                onClick={() => setLanguage(id)}
                className={cn(
                  'flex flex-1 flex-col items-center gap-3 rounded-xl border-2 p-4 transition-all duration-300 relative overflow-hidden group',
                  language === id
                    ? 'border-primary bg-gradient-to-br from-accent via-accent to-accent/80 shadow-md'
                    : 'border-border/50 bg-gradient-to-br from-card/50 to-card/30 hover:border-primary/50 hover:shadow-sm'
                )}
              >
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t from-transparent to-white/5 opacity-0 transition-opacity",
                  language === id && "opacity-100"
                )} />
                <div className={cn(
                  "relative z-10 transition-transform duration-200",
                  language === id && "scale-110"
                )}>
                  <FlagIcon className="w-10 h-7 drop-shadow-md" />
                </div>
                <span className="text-sm font-medium relative z-10">{t(labelKey)}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Color Theme */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            {t('colorTheme')}
          </CardTitle>
          <CardDescription>
            {t('colorThemeDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ColorThemeSelector
            currentTheme={settings.colorTheme}
            onSelectTheme={(themeId) => {
              onUpdateSettings({ colorTheme: themeId });
            }}
          />
        </CardContent>
      </Card>

      {/* Theme */}
      <Card>
        <CardHeader>
          <CardTitle>{t('appearance')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            {themeOptions.map(({ id, labelKey, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleSettingChange('theme', id)}
                className={cn(
                  'flex flex-1 flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-300 relative overflow-hidden group',
                  localSettings.theme === id
                    ? 'border-primary bg-gradient-to-br from-accent via-accent to-accent/80 shadow-md'
                    : 'border-border/50 bg-gradient-to-br from-card/50 to-card/30 hover:border-primary/50 hover:shadow-sm'
                )}
              >
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t from-transparent to-white/5 opacity-0 transition-opacity",
                  localSettings.theme === id && "opacity-100"
                )} />
                <Icon className={cn(
                  "h-5 w-5 relative z-10 transition-transform",
                  localSettings.theme === id && "scale-110"
                )} />
                <span className="text-sm font-medium relative z-10">{t(labelKey)}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>{t('dataManagement')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full gap-2"
            onClick={handleExport}
          >
            <Download className="h-4 w-4" />
            {t('exportData')}
          </Button>

          {!showImport ? (
            <Button 
              variant="outline" 
              className="w-full gap-2"
              onClick={() => setShowImport(true)}
            >
              <Upload className="h-4 w-4" />
              {t('importData')}
            </Button>
          ) : (
            <div className="space-y-2 animate-fade-in">
              <Textarea
                placeholder={t('pasteJson')}
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                rows={4}
              />
              {importSuccess === false && (
                <p className="text-sm text-destructive">
                  {t('importFailed')}
                </p>
              )}
              <div className="flex gap-2">
                <Button 
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setShowImport(false);
                    setImportData('');
                    setImportSuccess(null);
                  }}
                >
                  {t('cancel')}
                </Button>
                <Button 
                  className="flex-1 gap-2"
                  onClick={handleImport}
                  disabled={!importData.trim()}
                >
                  <Check className="h-4 w-4" />
                  {t('import')}
                </Button>
              </div>
            </div>
          )}

          <div className="pt-4 border-t">
            {!showClearConfirm ? (
              <Button 
                variant="destructive" 
                className="w-full gap-2"
                onClick={() => setShowClearConfirm(true)}
              >
                <Trash2 className="h-4 w-4" />
                {t('deleteAllData')}
              </Button>
            ) : (
              <div className="space-y-3 animate-fade-in">
                <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-destructive">
                  <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm font-medium">
                    {t('deleteAllDataWarning')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowClearConfirm(false)}
                  >
                    {t('cancel')}
                  </Button>
                  <Button 
                    variant="destructive"
                    className="flex-1"
                    onClick={handleClear}
                  >
                    {t('deletePermanently')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
