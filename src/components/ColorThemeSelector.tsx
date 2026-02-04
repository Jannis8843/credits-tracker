import { Check } from 'lucide-react';
import { COLOR_THEMES } from '@/types/colorThemes';
import { cn } from '@/lib/utils';

interface ColorThemeSelectorProps {
  currentTheme: string;
  onSelectTheme: (themeId: string) => void;
}

export const ColorThemeSelector = ({ currentTheme, onSelectTheme }: ColorThemeSelectorProps) => {
  return (
    <div className="grid grid-cols-4 gap-3">
      {COLOR_THEMES.map((theme) => {
        const isSelected = currentTheme === theme.id;
        const primaryHsl = theme.colors.primary;
        
        return (
          <button
            key={theme.id}
            onClick={() => onSelectTheme(theme.id)}
            className={cn(
              "group relative flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-300",
              isSelected 
                ? "border-primary bg-gradient-to-br from-accent/80 to-accent/40 shadow-lg scale-[1.02]" 
                : "border-border/50 bg-gradient-to-br from-card/80 to-card/40 hover:border-primary/50 hover:shadow-md hover:scale-[1.01]"
            )}
          >
            {/* Color Preview Circle */}
            <div 
              className={cn(
                "w-10 h-10 rounded-full shadow-lg transition-transform duration-300 relative overflow-hidden",
                "group-hover:scale-110",
                isSelected && "ring-2 ring-primary/50 ring-offset-2 ring-offset-background"
              )}
              style={{ 
                background: `linear-gradient(135deg, hsl(${primaryHsl}), hsl(${primaryHsl}) 60%, hsl(${primaryHsl} / 0.7))`,
                boxShadow: `0 4px 20px -4px hsl(${primaryHsl} / 0.5)`,
              }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent" />
              
              {/* Check mark for selected */}
              {isSelected && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <Check className="w-5 h-5 text-white drop-shadow-lg" strokeWidth={3} />
                </div>
              )}
            </div>
            
            {/* Theme Name */}
            <span className={cn(
              "text-xs font-medium transition-colors",
              isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
            )}>
              {theme.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};
