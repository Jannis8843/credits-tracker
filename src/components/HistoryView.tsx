import { useState, useMemo } from 'react';
import { format, isToday, isYesterday, isThisWeek, isThisMonth, parseISO } from 'date-fns';
import { de, enUS } from 'date-fns/locale';
import { Search, Trash2, Minus, Plus, Filter } from 'lucide-react';
import { CreditEntry } from '@/types/credits';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

type TimeFilter = 'all' | 'today' | 'week' | 'month';
type TypeFilter = 'all' | 'usage' | 'correction';

interface HistoryViewProps {
  entries: CreditEntry[];
  onDeleteEntry: (id: string) => void;
}

export const HistoryView = ({ entries, onDeleteEntry }: HistoryViewProps) => {
  const { t, language } = useLanguage();
  const dateLocale = language === 'de' ? de : enUS;
  
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const formatEntryDate = (dateString: string) => {
    const date = parseISO(dateString);
    if (isToday(date)) return t('today');
    if (isYesterday(date)) return t('yesterday');
    return format(date, language === 'de' ? 'dd. MMMM yyyy' : 'MMMM dd, yyyy', { locale: dateLocale });
  };

  const groupEntriesByDate = (entries: CreditEntry[]) => {
    const groups: Record<string, CreditEntry[]> = {};
    
    entries.forEach(entry => {
      const dateKey = format(parseISO(entry.date), 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(entry);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, items]) => ({
        date,
        label: formatEntryDate(items[0].date),
        entries: items.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
      }));
  };

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const date = parseISO(entry.date);
      
      // Time filter
      if (timeFilter === 'today' && !isToday(date)) return false;
      if (timeFilter === 'week' && !isThisWeek(date, { locale: dateLocale })) return false;
      if (timeFilter === 'month' && !isThisMonth(date)) return false;
      
      // Type filter
      if (typeFilter !== 'all' && entry.type !== typeFilter) return false;
      
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase();
        const noteMatch = entry.note?.toLowerCase().includes(searchLower);
        const amountMatch = entry.amount.toString().includes(search);
        if (!noteMatch && !amountMatch) return false;
      }
      
      return true;
    });
  }, [entries, timeFilter, typeFilter, search, dateLocale]);

  const groupedEntries = useMemo(() => 
    groupEntriesByDate(filteredEntries), 
    [filteredEntries, language]
  );

  return (
    <div className="flex flex-col gap-4 p-4 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{t('history')}</h1>

      {/* Search */}
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
        <Input
          placeholder={language === 'de' ? 'Suchen...' : 'Search...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border-border/50 shadow-sm transition-all focus:shadow-md focus:border-primary/50"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <Select value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
          <SelectTrigger className="flex-1">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === 'de' ? 'Alle Zeiten' : 'All time'}</SelectItem>
            <SelectItem value="today">{t('today')}</SelectItem>
            <SelectItem value="week">{language === 'de' ? 'Diese Woche' : 'This week'}</SelectItem>
            <SelectItem value="month">{language === 'de' ? 'Dieser Monat' : 'This month'}</SelectItem>
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TypeFilter)}>
          <SelectTrigger className="flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === 'de' ? 'Alle Typen' : 'All types'}</SelectItem>
            <SelectItem value="usage">{t('usage')}</SelectItem>
            <SelectItem value="correction">{language === 'de' ? 'Korrekturen' : 'Corrections'}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Entries List */}
      {groupedEntries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <p>{t('noEntries')}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedEntries.map((group, groupIndex) => (
            <div key={group.date} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.label}
              </h3>
              <div className="space-y-2">
                {group.entries.map((entry, entryIndex) => (
                  <Card 
                    key={entry.id}
                    className="animate-fade-in group/card hover:scale-[1.01] active:scale-[0.99] transition-transform"
                    style={{ 
                      animationDelay: `${(groupIndex * 3 + entryIndex) * 50}ms` 
                    }}
                  >
                    <CardContent className="flex items-center justify-between p-4 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full',
                          entry.type === 'usage' 
                            ? 'bg-destructive/10 text-destructive' 
                            : 'bg-success/10 text-success'
                        )}>
                          {entry.type === 'usage' ? (
                            <Minus className="h-5 w-5" />
                          ) : (
                            <Plus className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className={cn(
                            'font-semibold',
                            entry.type === 'usage' ? 'text-destructive' : 'text-success'
                          )}>
                            {entry.type === 'usage' ? '-' : '+'}{entry.amount} {t('credits')}
                          </p>
                          {entry.note && (
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {entry.note}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {format(parseISO(entry.createdAt), 'HH:mm', { locale: dateLocale })} {language === 'de' ? 'Uhr' : ''}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteEntry(entry.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
