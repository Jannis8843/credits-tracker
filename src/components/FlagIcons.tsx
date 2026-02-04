import { cn } from '@/lib/utils';

interface FlagIconProps {
  className?: string;
}

export const GermanFlagIcon = ({ className }: FlagIconProps) => (
  <svg 
    viewBox="0 0 32 24" 
    className={cn("w-8 h-6 rounded-sm shadow-sm", className)}
    aria-label="German flag"
  >
    <defs>
      <linearGradient id="de-black" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1a1a1a" />
        <stop offset="100%" stopColor="#0d0d0d" />
      </linearGradient>
      <linearGradient id="de-red" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e63946" />
        <stop offset="100%" stopColor="#c1121f" />
      </linearGradient>
      <linearGradient id="de-gold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffd60a" />
        <stop offset="100%" stopColor="#e6b800" />
      </linearGradient>
    </defs>
    <rect width="32" height="8" fill="url(#de-black)" />
    <rect y="8" width="32" height="8" fill="url(#de-red)" />
    <rect y="16" width="32" height="8" fill="url(#de-gold)" />
    {/* Subtle inner shadow for depth */}
    <rect 
      width="32" 
      height="24" 
      fill="none" 
      stroke="rgba(0,0,0,0.15)" 
      strokeWidth="0.5"
      rx="1"
    />
  </svg>
);

export const BritishFlagIcon = ({ className }: FlagIconProps) => (
  <svg 
    viewBox="0 0 32 24" 
    className={cn("w-8 h-6 rounded-sm shadow-sm", className)}
    aria-label="British flag"
  >
    <defs>
      <linearGradient id="uk-blue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1d4ed8" />
        <stop offset="100%" stopColor="#1e3a8a" />
      </linearGradient>
      <linearGradient id="uk-red" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#b91c1c" />
      </linearGradient>
    </defs>
    {/* Blue background */}
    <rect width="32" height="24" fill="url(#uk-blue)" />
    
    {/* White diagonal stripes */}
    <path d="M0,0 L32,24 M32,0 L0,24" stroke="white" strokeWidth="4" />
    
    {/* Red diagonal stripes (offset for proper Union Jack) */}
    <path d="M0,0 L14,12 M18,12 L32,0" stroke="url(#uk-red)" strokeWidth="2" />
    <path d="M0,24 L14,12 M18,12 L32,24" stroke="url(#uk-red)" strokeWidth="2" />
    
    {/* White cross */}
    <rect x="13" width="6" height="24" fill="white" />
    <rect y="9" width="32" height="6" fill="white" />
    
    {/* Red cross */}
    <rect x="14" width="4" height="24" fill="url(#uk-red)" />
    <rect y="10" width="32" height="4" fill="url(#uk-red)" />
    
    {/* Subtle inner shadow for depth */}
    <rect 
      width="32" 
      height="24" 
      fill="none" 
      stroke="rgba(0,0,0,0.15)" 
      strokeWidth="0.5"
      rx="1"
    />
  </svg>
);
