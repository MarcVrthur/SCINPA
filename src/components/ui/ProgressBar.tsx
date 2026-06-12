import React from 'react';
import { cn } from '@/lib/utils';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'brand' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
}

export function ProgressBar({ 
  value = 0, 
  max = 100, 
  indeterminate, 
  size = 'md',
  variant = 'brand',
  showLabel,
  className,
  ...props 
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const sizes = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };
  
  const variants = {
    brand: "bg-indigo-600",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-red-500",
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span className="text-slate-700">Progression</span>
          <span className="text-slate-500">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn("w-full bg-slate-100 rounded-full overflow-hidden", sizes[size])}>
        <div 
          className={cn(
            "h-full transition-all duration-300 ease-out rounded-full",
            variants[variant],
            indeterminate ? "w-1/2 animate-[progress_1.5s_ease-in-out_infinite]" : ""
          )}
          style={!indeterminate ? { width: `${percentage}%` } : undefined}
          role="progressbar"
          aria-valuenow={!indeterminate ? value : undefined}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
      
      {indeterminate && (
        <style>{`
          @keyframes progress {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      )}
    </div>
  );
}
