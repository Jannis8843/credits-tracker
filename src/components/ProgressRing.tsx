import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

const clampPercent = (value: number) => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
};

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  isWarning?: boolean;
  warningThreshold?: number;
  usedLabel?: string;
}

export const ProgressRing = ({ 
  percentage, 
  size = 200, 
  strokeWidth = 12,
  isWarning = false,
  warningThreshold = 80,
  usedLabel = 'verwendet',
}: ProgressRingProps) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const safeAnimated = clampPercent(animatedPercentage);
  const safePercentage = clampPercent(percentage);
  const safeThreshold = clampPercent(warningThreshold);

  const offset = circumference - (safeAnimated / 100) * circumference;
  const prevPercentage = useRef(0);

  useEffect(() => {
    const startValue = prevPercentage.current;
    const endValue = safePercentage;
    const duration = 1200;
    const startTime = performance.now();
    setIsAnimating(true);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Spring-like easing for more dynamic feel
      const easeOutBack = (x: number): number => {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
      };
      
      const currentValue = startValue + (endValue - startValue) * easeOutBack(progress);
      // Clamp to avoid overshoot wrap-around (easeOutBack can exceed 0..100)
      const clamped = Math.min(100, Math.max(0, currentValue));
      setAnimatedPercentage(clamped);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
    prevPercentage.current = endValue;
  }, [safePercentage]);

  const getGradientId = () => {
    if (isWarning) return 'warningGradient';
    if (safeAnimated >= 90) return 'dangerGradient';
    return 'primaryGradient';
  };

  // NOTE: We rotate circles in-SVG by -90deg (transform) to start at 12 o'clock.
  // Therefore, for point positioning we also use angle starting at -90deg.
  const thresholdAngle = (safeThreshold / 100) * 2 * Math.PI - Math.PI / 2;
  const progressAngle = (safeAnimated / 100) * 2 * Math.PI - Math.PI / 2;
  const progressX = size / 2 + radius * Math.cos(progressAngle);
  const progressY = size / 2 + radius * Math.sin(progressAngle);

  // New robust threshold system: render a short arc segment at the threshold position.
  // This avoids pixel rounding / responsive issues and stays exact across sizes.
  const markerArcPercent = 1.8; // length of the arc in % of circumference
  const markerArcLen = (markerArcPercent / 100) * circumference;
  // With the circle rotated -90deg, dashOffset maps 0% to top.
  // strokeDashoffset moves the dash *backwards* along the path.
  const markerDashOffset = circumference - (safeThreshold / 100) * circumference - markerArcLen / 2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
      >
        <defs>
          {/* Primary gradient */}
          <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="50%" stopColor="hsl(var(--chart-1))" />
            <stop offset="100%" stopColor="hsl(var(--chart-2))" />
          </linearGradient>
          
          {/* Warning gradient */}
          <linearGradient id="warningGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--warning))" />
            <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0.7} />
          </linearGradient>
          
          {/* Danger gradient */}
          <linearGradient id="dangerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--destructive))" />
            <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0.7} />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Background circle with subtle pattern */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--secondary))"
          strokeWidth={strokeWidth}
          strokeOpacity={0.3}
        />
        
        {/* Track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth / 3}
          strokeOpacity={0.5}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />

        {/* Progress circle with gradient */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${getGradientId()})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          filter="url(#glow)"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className={cn(
            isAnimating && "drop-shadow-lg"
          )}
        />

        {/* Warning threshold marker - circle indicator */}
        {safeThreshold > 0 && safeThreshold < 100 && (
          <circle
            cx={size / 2 + radius * Math.cos(thresholdAngle)}
            cy={size / 2 + radius * Math.sin(thresholdAngle)}
            r={strokeWidth / 2 + 3}
            fill="hsl(var(--warning))"
            stroke="hsl(var(--background))"
            strokeWidth={2}
            className="drop-shadow-md"
          />
        )}

        {/* Animated dot at the end of progress */}
        {safeAnimated > 0 && (
          <circle
            cx={progressX}
            cy={progressY}
            r={strokeWidth / 2 + 2}
            fill="hsl(var(--background))"
            stroke={isWarning ? "hsl(var(--warning))" : "hsl(var(--primary))"}
            strokeWidth={3}
            className={cn(
              isAnimating && "animate-glow-pulse"
            )}
          />
        )}
      </svg>

      {/* Center content with enhanced styling */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="relative">
          <span className={cn(
            "text-5xl font-bold transition-all duration-500",
            isWarning ? "text-warning" : "text-foreground"
          )}>
            {Math.round(safeAnimated)}
            <span className="text-2xl text-muted-foreground">%</span>
          </span>
        </div>
        <span className="text-sm text-muted-foreground font-medium mt-1">{usedLabel}</span>
      </div>
    </div>
  );
};
