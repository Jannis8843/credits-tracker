import { 
  Bot, Briefcase, Target, Zap, Sparkles, Palette, BarChart3, Rocket,
  Gem, Star, Flame, Lightbulb, Cpu, Globe, Heart, Crown,
  LucideIcon
} from 'lucide-react';
import { ProfileIconName } from '@/types/credits';
import { cn } from '@/lib/utils';

const iconMap: Record<ProfileIconName, LucideIcon> = {
  'bot': Bot,
  'briefcase': Briefcase,
  'target': Target,
  'zap': Zap,
  'sparkles': Sparkles,
  'palette': Palette,
  'bar-chart-3': BarChart3,
  'rocket': Rocket,
  'gem': Gem,
  'star': Star,
  'flame': Flame,
  'lightbulb': Lightbulb,
  'cpu': Cpu,
  'globe': Globe,
  'heart': Heart,
  'crown': Crown,
};

interface ProfileIconProps {
  name: ProfileIconName;
  size?: number;
  accentColor?: string;
  glow?: boolean;
  className?: string;
}

export const ProfileIcon = ({ 
  name, 
  size = 20, 
  accentColor, 
  glow = false,
  className 
}: ProfileIconProps) => {
  const Icon = iconMap[name] || Bot;
  
  return (
    <div 
      className={cn(
        "flex items-center justify-center rounded-lg transition-all duration-300",
        className
      )}
      style={{
        color: accentColor,
        filter: glow && accentColor ? `drop-shadow(0 0 8px ${accentColor})` : undefined,
      }}
    >
      <Icon size={size} strokeWidth={2} />
    </div>
  );
};
