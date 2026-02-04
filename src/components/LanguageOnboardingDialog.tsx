import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/i18n/translations';
import { GermanFlagIcon, BritishFlagIcon } from '@/components/FlagIcons';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

const ONBOARDING_COMPLETE_KEY = 'lovable-credits-language-onboarded';

const languageOptions: { id: Language; label: string; FlagIcon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'de', label: 'Deutsch', FlagIcon: GermanFlagIcon },
  { id: 'en', label: 'English', FlagIcon: BritishFlagIcon },
];

export const LanguageOnboardingDialog = () => {
  const { setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);

  useEffect(() => {
    try {
      const isOnboarded = localStorage.getItem(ONBOARDING_COMPLETE_KEY);
      if (!isOnboarded) {
        setOpen(true);
      }
    } catch (e) {
      console.error('Failed to check onboarding status:', e);
    }
  }, []);

  const handleConfirm = () => {
    if (selectedLanguage) {
      setLanguage(selectedLanguage);
      try {
        localStorage.setItem(ONBOARDING_COMPLETE_KEY, 'true');
      } catch (e) {
        console.error('Failed to save onboarding status:', e);
      }
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent 
        className="sm:max-w-md border-2 border-primary/20 bg-gradient-to-br from-background via-background to-accent/30"
        hideCloseButton
      >
        <DialogHeader className="text-center space-y-3">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
            <Globe className="w-7 h-7 text-primary-foreground" />
          </div>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Willkommen! / Welcome!
          </DialogTitle>
          <DialogDescription className="text-base">
            Bitte wähle deine Sprache / Please choose your language
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-4 py-6">
          {languageOptions.map(({ id, label, FlagIcon }) => (
            <button
              key={id}
              onClick={() => setSelectedLanguage(id)}
              className={cn(
                'flex flex-1 flex-col items-center gap-4 rounded-2xl border-2 p-6 transition-all duration-300 relative overflow-hidden group',
                selectedLanguage === id
                  ? 'border-primary bg-gradient-to-br from-accent via-accent to-accent/80 shadow-lg shadow-primary/20 scale-[1.02]'
                  : 'border-border/50 bg-gradient-to-br from-card/50 to-card/30 hover:border-primary/50 hover:shadow-md'
              )}
            >
              <div className={cn(
                "absolute inset-0 bg-gradient-to-t from-transparent to-white/5 opacity-0 transition-opacity",
                selectedLanguage === id && "opacity-100"
              )} />
              <div className={cn(
                "relative z-10 transition-transform duration-300",
                selectedLanguage === id && "scale-110"
              )}>
                <FlagIcon className="w-12 h-9 drop-shadow-lg" />
              </div>
              <span className={cn(
                "text-base font-semibold relative z-10 transition-colors",
                selectedLanguage === id && "text-primary"
              )}>
                {label}
              </span>
              {selectedLanguage === id && (
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-primary animate-pulse" />
              )}
            </button>
          ))}
        </div>

        <Button
          size="lg"
          className="w-full h-12 text-base rounded-xl"
          disabled={!selectedLanguage}
          onClick={handleConfirm}
        >
          {selectedLanguage === 'de' ? 'Weiter' : selectedLanguage === 'en' ? 'Continue' : 'Weiter / Continue'}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
