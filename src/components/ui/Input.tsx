import React, { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
  className?: string;
  id?: string;
  value?: string | number;
  type?: string;
  placeholder?: string;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({ label, error, helpText, className, id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label htmlFor={id} className="font-semibold text-sm text-[var(--color-ink-900)]">{label}</label>}
      <input
        id={id}
        className={cn(
          "w-full px-3 py-2 text-sm rounded-[var(--radius-control)] border focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-colors",
          error 
            ? "border-[var(--color-state-rejected)] focus:border-[var(--color-state-rejected)] focus:ring-[var(--color-state-rejected)]" 
            : "border-[var(--color-border)] focus:border-[var(--color-brand-500)] focus:ring-[var(--color-brand-500)]",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-[var(--color-state-rejected)] font-medium cursor-pointer">{error}</span>}
      {helpText && !error && <span className="text-xs text-[var(--color-ink-400)]">{helpText}</span>}
    </div>
  );
}

export function SearchInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-ink-400)]" />
      <input
        type="text"
        className="w-full pl-9 pr-3 py-2 text-sm bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)] transition-colors"
        {...props}
      />
    </div>
  );
}
