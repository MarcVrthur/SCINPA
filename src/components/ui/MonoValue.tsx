import React from 'react';
import { cn } from '@/lib/utils';

export function MonoValue({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("font-mono font-medium tracking-tight whitespace-nowrap", className)}>
      {children}
    </span>
  );
}
