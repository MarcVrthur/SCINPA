import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export interface AlertInlineProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'warning' | 'error' | 'success';
  title?: string;
  children: React.ReactNode;
}

export function AlertInline({ 
  variant = 'info', 
  title, 
  children, 
  className, 
  ...props 
}: AlertInlineProps) {
  const configs = {
    info: {
      div: "bg-blue-50 border-blue-200 text-blue-800",
      icon: <Info className="w-5 h-5 text-blue-600 mt-0.5" />,
      title: "text-blue-900",
    },
    warning: {
      div: "bg-amber-50 border-amber-200 text-amber-800 tracking-tight",
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />,
      title: "text-amber-900",
    },
    error: {
      div: "bg-red-50 border-red-200 text-red-800",
      icon: <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />,
      title: "text-red-900",
    },
    success: {
      div: "bg-emerald-50 border-emerald-200 text-emerald-800",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />,
      title: "text-emerald-900",
    },
  };

  const current = configs[variant];

  return (
    <div 
      className={cn("flex gap-3 p-4 rounded-lg border shadow-sm", current.div, className)}
      {...props}
    >
      <div className="shrink-0">{current.icon}</div>
      <div className="flex-1">
        {title && <h4 className={cn("text-sm font-bold mb-1", current.title)}>{title}</h4>}
        <div className="text-sm leading-relaxed opacity-90">{children}</div>
      </div>
    </div>
  );
}
