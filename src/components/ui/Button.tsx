import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50 disabled:opacity-50 disabled:pointer-events-none";
    
    // Density comfortable-dense base padding:
    const sizeStyles = "px-4 py-2 text-sm";
    
    const variants = {
      primary: "bg-[var(--color-brand-700)] text-white hover:bg-[var(--color-brand-500)] focus:ring-[var(--color-brand-700)]",
      secondary: "border border-[var(--color-border)] bg-transparent text-[var(--color-ink-900)] hover:bg-[var(--color-surface-2)] focus:ring-[var(--color-ink-400)]",
      ghost: "bg-transparent text-[var(--color-brand-700)] hover:bg-[var(--color-brand-100)] focus:ring-[var(--color-brand-700)]",
      danger: "bg-[var(--color-state-rejected)] text-white hover:bg-red-800 focus:ring-[var(--color-state-rejected)]",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles, variants[variant], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
