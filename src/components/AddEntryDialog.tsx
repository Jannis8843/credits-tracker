import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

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

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md mx-4 rounded-2xl bg-gradient-to-br from-card via-card to-card/90 border border-border/50 backdrop-blur-xl p-6 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{t('addEntry')}</DialogTitle>
        </DialogHeader>
        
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
      </DialogContent>
    </Dialog>
  );
};
