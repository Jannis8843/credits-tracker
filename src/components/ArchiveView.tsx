import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { ChevronDown, ChevronUp, TrendingDown, Minus, Plus } from 'lucide-react';
import { MonthlyData } from '@/types/credits';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

interface ArchiveViewProps {
  archive: MonthlyData[];
  settings: { monthlyQuota: number };
}

export const ArchiveView = ({ archive, settings }: ArchiveViewProps) => {
  const { t, language } = useLanguage();
  const dateLocale = language === 'de' ? de : enUS;
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

  const sortedArchive = [...archive].sort((a, b) => b.month.localeCompare(a.month));

  const toggleMonth = (month: string) => {
    setExpandedMonth(prev => prev === month ? null : month);
  };

  const formatMonthLabel = (monthStr: string) => {
    const date = parseISO(`${monthStr}-01`);
    return format(date, 'MMMM yyyy', { locale: dateLocale });
  };

  const calculateEfficiency = (data: MonthlyData) => {
    const netUsed = data.totalUsed - data.totalCorrections;
    const percentage = (netUsed / settings.monthlyQuota) * 100;
    return Math.min(percentage, 100);
  };

  if (sortedArchive.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-4 pb-24 animate-fade-in">
        <h1 className="text-2xl font-bold mb-8">{t('archive')}</h1>
        <div className="text-center text-muted-foreground py-12">
          <TrendingDown className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>{t('noArchive')}</p>
          <p className="text-sm">{t('noArchiveDesc')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{t('archive')}</h1>
      <p className="text-muted-foreground">
        {sortedArchive.length} {sortedArchive.length === 1 
          ? (language === 'de' ? 'Monat' : 'month') 
          : (language === 'de' ? 'Monate' : 'months')} {language === 'de' ? 'archiviert' : 'archived'}
      </p>

      <div className="space-y-3">
        {sortedArchive.map((monthData, index) => {
          const isExpanded = expandedMonth === monthData.month;
          const netUsed = monthData.totalUsed - monthData.totalCorrections;
          const efficiency = calculateEfficiency(monthData);

          return (
            <Card 
              key={monthData.month}
              className="animate-fade-in overflow-hidden group/card hover:scale-[1.01] active:scale-[0.99] transition-transform"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader
                className="cursor-pointer p-4 relative z-10"
                onClick={() => toggleMonth(monthData.month)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg capitalize">
                      {formatMonthLabel(monthData.month)}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {monthData.entries.length} {t('entries')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold">{netUsed.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')}</p>
                      <p className="text-xs text-muted-foreground">
                        {language === 'de' ? 'Credits verbraucht' : 'credits used'}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3 h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div 
                    className={cn(
                      'h-full rounded-full transition-all duration-500',
                      efficiency >= 80 ? 'bg-warning' : 'bg-primary'
                    )}
                    style={{ width: `${efficiency}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round(efficiency)}% {language === 'de' ? 'des Kontingents genutzt' : 'of quota used'}
                </p>
              </CardHeader>

              {isExpanded && (
                <CardContent className="border-t border-border/30 p-4 animate-fade-in relative z-10">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="rounded-xl bg-gradient-to-br from-destructive/15 to-destructive/5 p-3 shadow-sm border border-destructive/10">
                      <p className="text-sm text-muted-foreground">{t('usage')}</p>
                      <p className="text-xl font-bold text-destructive">
                        -{monthData.totalUsed.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-gradient-to-br from-success/15 to-success/5 p-3 shadow-sm border border-success/10">
                      <p className="text-sm text-muted-foreground">{language === 'de' ? 'Korrekturen' : 'Corrections'}</p>
                      <p className="text-xl font-bold text-success">
                        +{monthData.totalCorrections.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')}
                      </p>
                    </div>
                  </div>

                  <h4 className="font-medium mb-2">{language === 'de' ? 'Letzte Einträge' : 'Recent entries'}</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {monthData.entries.slice(0, 10).map(entry => (
                      <div 
                        key={entry.id}
                        className="flex items-center justify-between rounded-lg bg-secondary/50 p-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            'flex h-6 w-6 items-center justify-center rounded-full',
                            entry.type === 'usage' 
                              ? 'bg-destructive/20 text-destructive' 
                              : 'bg-success/20 text-success'
                          )}>
                            {entry.type === 'usage' ? (
                              <Minus className="h-3 w-3" />
                            ) : (
                              <Plus className="h-3 w-3" />
                            )}
                          </div>
                          <span className="text-sm">
                            {entry.type === 'usage' ? '-' : '+'}{entry.amount}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {format(parseISO(entry.date), 'dd.MM.', { locale: dateLocale })}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
