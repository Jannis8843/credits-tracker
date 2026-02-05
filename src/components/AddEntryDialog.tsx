import { useState, useEffect } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

interface AddEntryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number, type: 'usage' | 'correction', note?: string) => void;
  initialType?: 'usage' | 'correction';
}

export const AddEntryDialog = ({ isOpen, onClose, onSubmit, initialType = 'usage' }: AddEntryDialogProps) => {
  const { t, language } = useLanguage();
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'usage' | 'correction'>(initialType);
  const [note, setNote] = useState('');

  // Update type when initialType changes (dialog opens with different type)
  useEffect(() => {
    if (isOpen) {
      setType(initialType);
    }
  }, [isOpen, initialType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseInt(amount, 10);
    if (numAmount > 0) {
      onSubmit(numAmount, type, note.trim() || undefined);
      setAmount('');
      setNote('');
      setType('usage');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:items-center sm:pt-0">
      {/* Backdrop with animated blur */}
      <div 
        className="fixed inset-0 bg-background/60 animate-backdrop-blur-in"
        onClick={onClose}
      />
      
      {/* Dialog with spring animation and enhanced glassmorphism */}
      <div className="relative z-50 w-full max-w-md mx-4 animate-dialog-spring-in rounded-2xl bg-gradient-to-br from-card via-card to-card/90 border border-border/50 backdrop-blur-xl p-6 shadow-2xl">
        {/* Subtle glow effect behind dialog */}
        <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 rounded-3xl blur-xl opacity-60 -z-10" />
        
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{t('addEntry')}</h2>
          <button 
            onClick={onClose}
            className="rounded-full p-2 hover:bg-secondary transition-colors active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Type Toggle */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setType('usage')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-lg border-2 p-4 transition-all',
                type === 'usage'
                  ? 'border-primary bg-accent text-accent-foreground'
                  : 'border-border hover:border-primary/50'
              )}
            >
              <Minus className="h-5 w-5" />
              <span className="font-medium">{t('usageType')}</span>
            </button>
            <button
              type="button"
              onClick={() => setType('correction')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-lg border-2 p-4 transition-all',
                type === 'correction'
                  ? 'border-success bg-success/10 text-success'
                  : 'border-border hover:border-success/50'
              )}
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">{t('correctionType')}</span>
            </button>
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <Label htmlFor="amount">{t('amount')} {t('credits')}</Label>
            <Input
              id="amount"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={amount}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                setAmount(value);
              }}
              placeholder={language === 'de' ? 'z.B. 50' : 'e.g. 50'}
              className="text-lg h-12"
              autoFocus
            />
          </div>

          {/* Note Input */}
          <div className="space-y-2">
            <Label htmlFor="note">{t('note')} ({language === 'de' ? 'optional' : 'optional'})</Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('noteOptional')}
              className="resize-none"
              rows={2}
            />
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full h-12 text-base"
            disabled={!amount || parseInt(amount, 10) <= 0}
          >
            {type === 'usage' ? t('subtractCredits') : (language === 'de' ? 'Credits gutschreiben' : 'Add credits')}
          </Button>
        </form>
      </div>
    </div>
  );
};
