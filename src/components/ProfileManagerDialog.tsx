import { useState } from 'react';
import { Profile, ProfileSettings, PROFILE_COLORS, PROFILE_ICONS, DEFAULT_PROFILE_SETTINGS, ProfileIconName } from '@/types/credits';
import { ProfileIcon } from '@/components/ProfileIcon';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, Check, Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProfileManagerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: Profile[];
  activeProfile: Profile;
  onAddProfile: (name: string, icon: string, accentColor: string, settings?: Partial<ProfileSettings>) => void;
  onUpdateProfile: (profileId: string, updates: Partial<Pick<Profile, 'name' | 'icon' | 'accentColor' | 'settings'>>) => void;
  onDeleteProfile: (profileId: string) => void;
  onSwitchProfile: (profileId: string) => void;
}

interface ProfileFormData {
  name: string;
  icon: ProfileIconName;
  accentColor: string;
  monthlyQuota: number;
  dailyCredits: number;
  warningThreshold: number;
}

const defaultFormData: ProfileFormData = {
  name: '',
  icon: PROFILE_ICONS[0],
  accentColor: PROFILE_COLORS[0],
  monthlyQuota: DEFAULT_PROFILE_SETTINGS.monthlyQuota,
  dailyCredits: DEFAULT_PROFILE_SETTINGS.dailyCredits,
  warningThreshold: DEFAULT_PROFILE_SETTINGS.warningThreshold,
};

export const ProfileManagerDialog = ({
  isOpen,
  onClose,
  profiles,
  activeProfile,
  onAddProfile,
  onUpdateProfile,
  onDeleteProfile,
  onSwitchProfile,
}: ProfileManagerDialogProps) => {
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<ProfileFormData>(defaultFormData);

  const resetForm = () => {
    setFormData(defaultFormData);
    setEditingProfileId(null);
    setIsCreating(false);
  };

  const handleStartCreate = () => {
    setFormData(defaultFormData);
    setIsCreating(true);
    setEditingProfileId(null);
  };

  const handleStartEdit = (profile: Profile) => {
    setFormData({
      name: profile.name,
      icon: profile.icon as ProfileIconName,
      accentColor: profile.accentColor,
      monthlyQuota: profile.settings.monthlyQuota,
      dailyCredits: profile.settings.dailyCredits,
      warningThreshold: profile.settings.warningThreshold,
    });
    setEditingProfileId(profile.id);
    setIsCreating(false);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    if (isCreating) {
      onAddProfile(formData.name, formData.icon, formData.accentColor, {
        monthlyQuota: formData.monthlyQuota,
        dailyCredits: formData.dailyCredits,
        warningThreshold: formData.warningThreshold,
      });
    } else if (editingProfileId) {
      onUpdateProfile(editingProfileId, {
        name: formData.name,
        icon: formData.icon,
        accentColor: formData.accentColor,
        settings: {
          monthlyQuota: formData.monthlyQuota,
          dailyCredits: formData.dailyCredits,
          warningThreshold: formData.warningThreshold,
        },
      });
    }
    resetForm();
  };

  const handleDelete = (profileId: string) => {
    if (profiles.length <= 1) return;
    onDeleteProfile(profileId);
    if (editingProfileId === profileId) {
      resetForm();
    }
  };

  const isEditing = isCreating || editingProfileId !== null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) { resetForm(); onClose(); } }}>
      <DialogContent className="max-w-md max-h-[85vh] p-0 overflow-hidden rounded-2xl">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>
            {isCreating ? 'Neues Profil erstellen' : editingProfileId ? 'Profil bearbeiten' : 'Profile verwalten'}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(85vh-80px)]">
          <div className="p-6 pt-4 space-y-4">
            {isEditing ? (
              // Edit/Create Form
              <div className="space-y-5 animate-fade-in">
                {/* Name */}
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Profilname"
                    maxLength={30}
                  />
                </div>

                {/* Icon Selection */}
                <div className="space-y-2">
                  <Label>Icon</Label>
                  <div className="flex flex-wrap gap-2">
                    {PROFILE_ICONS.map((icon) => (
                      <button
                        key={icon}
                        onClick={() => setFormData(prev => ({ ...prev, icon }))}
                        className={cn(
                          "w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200",
                          formData.icon === icon 
                            ? "bg-primary/20 ring-2 ring-primary scale-110" 
                            : "bg-muted/50 hover:bg-muted"
                        )}
                      >
                        <ProfileIcon 
                          name={icon} 
                          size={20}
                          accentColor={formData.icon === icon ? formData.accentColor : undefined}
                          glow={formData.icon === icon}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="space-y-2">
                  <Label>Akzentfarbe</Label>
                  <div className="flex flex-wrap gap-2">
                    {PROFILE_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => setFormData(prev => ({ ...prev, accentColor: color }))}
                        className={cn(
                          "w-8 h-8 rounded-full transition-all duration-200",
                          formData.accentColor === color 
                            ? "ring-2 ring-offset-2 ring-offset-background scale-110" 
                            : "hover:scale-105"
                        )}
                        style={{ 
                          backgroundColor: color,
                          '--tw-ring-color': color,
                        } as React.CSSProperties}
                      />
                    ))}
                  </div>
                </div>

                {/* Monthly Quota */}
                <div className="space-y-2">
                  <Label>Monatliches Kontingent: {formData.monthlyQuota}</Label>
                  <Slider
                    value={[formData.monthlyQuota]}
                    onValueChange={([value]) => setFormData(prev => ({ ...prev, monthlyQuota: value }))}
                    min={100}
                    max={5000}
                    step={50}
                  />
                </div>

                {/* Daily Credits */}
                <div className="space-y-2">
                  <Label>Tägliche Credits: {formData.dailyCredits}</Label>
                  <Slider
                    value={[formData.dailyCredits]}
                    onValueChange={([value]) => setFormData(prev => ({ ...prev, dailyCredits: value }))}
                    min={1}
                    max={200}
                    step={1}
                  />
                </div>

                {/* Warning Threshold */}
                <div className="space-y-2">
                  <Label>Warnschwelle: {formData.warningThreshold}%</Label>
                  <Slider
                    value={[formData.warningThreshold]}
                    onValueChange={([value]) => setFormData(prev => ({ ...prev, warningThreshold: value }))}
                    min={50}
                    max={95}
                    step={5}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={resetForm} className="flex-1">
                    Abbrechen
                  </Button>
                  <Button 
                    onClick={handleSave} 
                    className="flex-1"
                    disabled={!formData.name.trim()}
                    style={{ backgroundColor: formData.accentColor }}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Speichern
                  </Button>
                </div>
              </div>
            ) : (
              // Profile List
              <div className="space-y-3">
                {profiles.map((profile) => (
                  <div
                    key={profile.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border transition-all duration-200",
                      profile.id === activeProfile.id 
                        ? "bg-primary/5 border-primary/30" 
                        : "bg-card/50 border-border/50 hover:bg-card/80"
                    )}
                  >
                    <button
                      onClick={() => onSwitchProfile(profile.id)}
                      className="flex items-center gap-3 flex-1 text-left"
                    >
                      <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center">
                        <ProfileIcon 
                          name={profile.icon as ProfileIconName}
                          size={22}
                          accentColor={profile.accentColor}
                          glow={profile.id === activeProfile.id}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{profile.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {profile.settings.monthlyQuota} Credits • {profile.settings.dailyCredits}/Tag
                        </div>
                      </div>
                      {profile.id === activeProfile.id && (
                        <div 
                          className="w-2.5 h-2.5 rounded-full animate-pulse"
                          style={{ backgroundColor: profile.accentColor }}
                        />
                      )}
                    </button>
                    
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleStartEdit(profile)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      {profiles.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(profile.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Add Profile Button */}
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={handleStartCreate}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Neues Profil erstellen
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
