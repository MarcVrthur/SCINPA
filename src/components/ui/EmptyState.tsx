import React from 'react';
import { cn } from '@/lib/utils';
import { FilterX, FolderOpen } from 'lucide-react';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon?: 'empty' | 'no-results' | 'error';
  action?: React.ReactNode;
}

export function EmptyState({ 
  title, 
  description, 
  icon = 'empty', 
  action, 
  className, 
  ...props 
}: EmptyStateProps) {
  const IconComponent = icon === 'no-results' ? FilterX : FolderOpen;

  return (
    <div 
      className={cn("flex flex-col items-center justify-center p-12 text-center", className)} 
      {...props}
    >
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <IconComponent className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
}
