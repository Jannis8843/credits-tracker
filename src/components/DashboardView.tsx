import { Plus, Minus, Calendar, AlertTriangle, Sparkles, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { ProgressRing } from '@/components/ProgressRing';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ReactNode, useEffect, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

interface DashboardStats {
  totalAvailable: number;
  used: number;
  remaining: number;
  percentage: number;
  daysPassed: number;
  remainingDays: number;
  daysInCurrentMonth: number;
  monthlyQuota: number;
  dailyCredits: number;
  warningThreshold: number;
  isWarning: boolean;
  todayRemaining: number;
  todayUsed: number;
}

interface DashboardViewProps {
  stats: DashboardStats;
  onAddEntry: (initialType?: 'usage' | 'correction') => void;
  profileSelector?: ReactNode;
}

export const DashboardView = ({ stats, onAddEntry, profileSelector }: DashboardViewProps) => {
  const { t, language } = useLanguage();
  const dateLocale = language === 'de' ? de : enUS;
  const currentMonth = format(new Date(), 'MMMM yyyy', { locale: dateLocale });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animations after mount
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col gap-6 p-4 pb-24 overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div 
          className={cn(
            "absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl transition-all duration-1000 ease-out",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20"
          )}
        />
        <div 
          className={cn(
            "absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-chart-2/10 blur-3xl transition-all duration-1000 delay-300 ease-out",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          )}
        />
      </div>

      {/* Header with glassmorphism */}
      <div 
        className={cn(
          "flex items-start justify-between transition-all duration-700 ease-out",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        )}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className={cn(
              "h-5 w-5 text-primary transition-all duration-500",
              isLoaded ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-180"
            )} />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
              {t('creditsTracker')}
            </h1>
          </div>
          <p className="text-muted-foreground capitalize text-sm">{currentMonth}</p>
        </div>
        <div className={cn(
          "transition-all duration-700 delay-100 ease-out",
          isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        )}>
          {profileSelector}
        </div>
      </div>

      {/* Warning Banner with enhanced animation */}
      {stats.isWarning && (
        <div 
          className={cn(
            "flex items-center gap-3 rounded-2xl bg-gradient-to-r from-warning/20 via-warning/10 to-warning/20 p-4 border border-warning/30 backdrop-blur-sm transition-all duration-700 delay-150 ease-out",
            isLoaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          )}
        >
          <div className="p-2 rounded-xl bg-warning/20">
            <AlertTriangle className="h-5 w-5 text-warning animate-bounce-soft" />
          </div>
          <span className="text-sm font-medium text-warning">
            {t('warningMessage', { percentage: Math.round(stats.percentage).toString() })}
          </span>
        </div>
      )}

      {/* Progress Ring with floating effect */}
      <div 
        className={cn(
          "flex justify-center py-6 transition-all duration-1000 delay-200 ease-out",
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-75"
        )}
      >
        <div className="relative">
          {/* Ambient glow behind the ring */}
          <div 
            className={cn(
              "absolute inset-0 rounded-full blur-3xl transition-all duration-1000 delay-500",
              stats.isWarning ? "bg-warning/30" : "bg-primary/30",
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
            )}
            style={{ transform: 'scale(0.7)' }}
          />
          <ProgressRing 
            percentage={stats.percentage} 
            isWarning={stats.isWarning}
            warningThreshold={stats.warningThreshold}
            size={240}
            strokeWidth={16}
            usedLabel={t('used')}
          />
        </div>
      </div>

      {/* Stats Grid with staggered animations */}
      <div className="grid grid-cols-3 gap-3">
        {/* Available Credits */}
        <div 
          className={cn(
            "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-card/80 border border-border/50 p-4 backdrop-blur-sm transition-all duration-700 delay-300 ease-out hover:scale-[1.02] hover:shadow-xl hover:border-success/30",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative flex flex-col items-center gap-1">
            <span className="text-xs text-muted-foreground font-medium">{t('available')}</span>
            <AnimatedCounter 
              value={stats.todayRemaining} 
              className="text-2xl font-bold text-success"
            />
            <span className="text-[10px] text-muted-foreground/70">{t('ofDaily')} {stats.dailyCredits}</span>
          </div>
        </div>

        {/* Total Remaining - Featured */}
        <div 
          className={cn(
            "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 border border-primary/30 p-4 backdrop-blur-sm transition-all duration-700 delay-400 ease-out hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/20",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className={cn(
            "absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full blur-2xl transition-all duration-500",
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
          )} />
          <div className="relative flex flex-col items-center gap-1">
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-primary" />
              <span className="text-xs text-primary font-semibold">{t('totalRemaining')}</span>
            </div>
            <AnimatedCounter 
              value={stats.monthlyQuota - stats.used} 
              className="text-2xl font-bold text-primary"
            />
            <span className="text-[10px] text-muted-foreground/70">{t('inMonth')}</span>
          </div>
        </div>
        
        {/* Used Credits */}
        <div 
          className={cn(
            "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-card/80 border border-border/50 p-4 backdrop-blur-sm transition-all duration-700 delay-500 ease-out hover:scale-[1.02] hover:shadow-xl",
            stats.isWarning && "hover:border-warning/30",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            stats.isWarning ? "from-warning/5" : "from-muted/5"
          )} />
          <div className="relative flex flex-col items-center gap-1">
            <span className="text-xs text-muted-foreground font-medium">{t('consumed')}</span>
            <AnimatedCounter 
              value={stats.used} 
              className={cn(
                "text-2xl font-bold transition-colors duration-300",
                stats.isWarning ? "text-warning" : "text-foreground"
              )}
            />
            <span className="text-[10px] text-muted-foreground/70">{t('credits')}</span>
          </div>
        </div>
      </div>

      {/* Days Info with glassmorphism */}
      <div 
        className={cn(
          "group relative overflow-hidden rounded-2xl bg-gradient-to-r from-card via-card to-card/90 border border-border/50 p-5 backdrop-blur-sm transition-all duration-700 delay-600 ease-out hover:border-primary/20",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={cn(
              "p-3 rounded-xl bg-primary/10 border border-primary/20 transition-all duration-500",
              "group-hover:scale-110 group-hover:rotate-3"
            )}>
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{t('day')} {stats.daysPassed} {t('of')} {stats.daysInCurrentMonth}</p>
              <p className="text-sm text-muted-foreground">
                {t('daysRemaining', { count: stats.remainingDays.toString() })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{stats.monthlyQuota}</p>
            <p className="text-xs text-muted-foreground">{t('monthlyLimit')}</p>
          </div>
        </div>
        
        {/* Progress bar for days */}
        <div className="relative mt-4 h-1.5 rounded-full bg-secondary/30 overflow-hidden">
          <div 
            className={cn(
              "absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out delay-800",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
            style={{ 
              width: isLoaded ? `${(stats.daysPassed / stats.daysInCurrentMonth) * 100}%` : '0%',
              transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s'
            }}
          />
        </div>
      </div>

      {/* Quick Actions with enhanced styling */}
      <div 
        className={cn(
          "grid grid-cols-2 gap-4 transition-all duration-700 delay-700 ease-out",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <Button 
          size="lg" 
          className="h-14 text-base gap-2 rounded-2xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          onClick={() => onAddEntry('usage')}
        >
          <Minus className="h-5 w-5" />
          {t('subtractCredits')}
        </Button>
        <Button 
          size="lg" 
          variant="outline"
          className="h-14 text-base gap-2 rounded-2xl border-2 border-success/50 text-success bg-success/5 hover:bg-success hover:text-success-foreground hover:border-success shadow-lg shadow-success/10 hover:shadow-xl hover:shadow-success/20"
          onClick={() => onAddEntry('correction')}
        >
          <Plus className="h-5 w-5" />
          {t('correction')}
        </Button>
      </div>
    </div>
  );
};
