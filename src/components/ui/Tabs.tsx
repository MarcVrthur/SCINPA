import React from 'react';
import { cn } from '@/lib/utils';

export interface Tab {
  id: string;
  label: string;
  count?: number;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: Tab[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'line' | 'pills';
}

export function Tabs({ tabs, activeId, onChange, variant = 'line', className, ...props }: TabsProps) {
  return (
    <div 
      className={cn(
        "flex gap-4 overflow-x-auto hide-scrollbar", 
        variant === 'line' ? "border-b border-slate-200" : "",
        className
      )}
      {...props}
    >
      {tabs.map(tab => {
        const isActive = tab.id === activeId;
        
        if (variant === 'line') {
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={cn(
                "whitespace-nowrap px-1 py-3 text-sm font-medium border-b-2 transition-colors",
                isActive 
                  ? "border-indigo-600 text-indigo-700" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              <div className="flex items-center gap-2">
                {tab.label}
                {tab.count !== undefined && (
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs",
                    isActive ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-600"
                  )}>
                    {tab.count}
                  </span>
                )}
              </div>
            </button>
          );
        }
        
        // Pills variant
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors",
              isActive 
                ? "bg-indigo-600 text-white shadow-sm" 
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            )}
          >
            <div className="flex items-center gap-2">
              {tab.label}
              {tab.count !== undefined && (
                <span className={cn(
                  "px-1.5 py-0.5 rounded-full text-xs",
                  isActive ? "bg-indigo-500/30 text-white" : "bg-slate-100 text-slate-500"
                )}>
                  {tab.count}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
