import { ChevronDown, Settings2 } from 'lucide-react';
import { Profile } from '@/types/credits';
import { ProfileIcon } from '@/components/ProfileIcon';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface ProfileSelectorProps {
  profiles: Profile[];
  activeProfile: Profile;
  onSwitchProfile: (profileId: string) => void;
  onManageProfiles: () => void;
}

export const ProfileSelector = ({
  profiles,
  activeProfile,
  onSwitchProfile,
  onManageProfiles,
}: ProfileSelectorProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group"
        >
          <ProfileIcon 
            name={activeProfile.icon as any}
            size={18}
            accentColor={activeProfile.accentColor}
            glow
            className="transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-medium text-sm">{activeProfile.name}</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="start" 
        className="w-56"
      >
        {profiles.map((profile, index) => (
          <DropdownMenuItem
            key={profile.id}
            onClick={() => onSwitchProfile(profile.id)}
            className={cn(
              "flex items-center gap-3 py-2.5 px-3 cursor-pointer",
              "opacity-0 animate-liquid-item-in",
              profile.id === activeProfile.id && "bg-primary/10"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <ProfileIcon 
              name={profile.icon as any}
              size={18}
              accentColor={profile.accentColor}
              glow={profile.id === activeProfile.id}
            />
            <div className="flex-1">
              <div className="font-medium text-sm">{profile.name}</div>
              <div className="text-xs text-muted-foreground">
                {profile.settings.monthlyQuota} Credits/Monat
              </div>
            </div>
            {profile.id === activeProfile.id && (
              <div 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: profile.accentColor }}
              />
            )}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="opacity-0 animate-liquid-item-in" style={{ animationDelay: `${profiles.length * 50}ms` }} />
        <DropdownMenuItem
          onClick={onManageProfiles}
          className="flex items-center gap-3 py-2.5 px-3 cursor-pointer opacity-0 animate-liquid-item-in"
          style={{ animationDelay: `${(profiles.length + 1) * 50}ms` }}
        >
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">Profile verwalten</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
