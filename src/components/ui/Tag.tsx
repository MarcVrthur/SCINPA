import React from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export interface TagProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'error';
  onRemove?: () => void;
  selectable?: boolean;
  selected?: boolean;
}

export function Tag({ 
  children, 
  variant = 'neutral', 
  onRemove, 
  selectable, 
  selected,
  className,
  ...props 
}: TagProps) {
  const isInteractive = selectable || onRemove;
  
  const variants = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    brand: "bg-indigo-50 text-indigo-700 border-indigo-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    error: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
        variants[variant],
        selectable && "cursor-pointer hover:bg-opacity-80",
        selectable && selected && "ring-2 ring-offset-1 ring-indigo-500",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:bg-black/10 rounded-full p-0.5"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
