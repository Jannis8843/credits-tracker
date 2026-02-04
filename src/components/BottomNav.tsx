import { Home, History, Archive, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

type View = 'dashboard' | 'history' | 'archive' | 'settings';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const BottomNav = ({ currentView, onViewChange }: BottomNavProps) => {
  const { t } = useLanguage();
  
  const navItems: { id: View; labelKey: 'dashboard' | 'history' | 'archive' | 'settings'; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', labelKey: 'dashboard', icon: Home },
    { id: 'history', labelKey: 'history', icon: History },
    { id: 'archive', labelKey: 'archive', icon: Archive },
    { id: 'settings', labelKey: 'settings', icon: Settings },
  ];
  
  const activeIndex = navItems.findIndex(item => item.id === currentView);

  return (
    <div className="fixed bottom-6 left-4 right-4 z-50 safe-area-inset-bottom">
      <nav className="mx-auto max-w-lg rounded-[28px] border border-white/20 bg-gradient-to-br from-background/80 via-background/70 to-background/60 backdrop-blur-2xl shadow-2xl dark:bg-gradient-to-br dark:from-background/60 dark:via-background/50 dark:to-background/40 dark:border-white/10 relative overflow-hidden before:absolute before:inset-0 before:rounded-[28px] before:bg-gradient-to-t before:from-transparent before:to-white/10 before:pointer-events-none">
        <div className="relative flex justify-around px-2 py-1">
          {/* Animated Indicator with Bounce */}
          <div 
            className="absolute top-1 bottom-1 bg-primary/15 rounded-[22px] transition-all duration-500 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)]"
            style={{
              width: `calc((100% - 16px) / 4)`,
              left: `calc(8px + ${activeIndex} * ((100% - 16px) / 4))`,
            }}
          />
          
          {navItems.map(({ id, labelKey, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              className={cn(
                'relative z-10 flex flex-1 flex-col items-center gap-0.5 py-2 px-3 rounded-[22px] transition-all duration-300',
                currentView === id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className={cn(
                'h-5 w-5 transition-all duration-300',
                currentView === id && 'scale-110'
              )} />
              <span className={cn(
                'text-[10px] font-medium transition-all duration-300',
                currentView === id ? 'opacity-100' : 'opacity-70'
              )}>{t(labelKey)}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export type { View };
