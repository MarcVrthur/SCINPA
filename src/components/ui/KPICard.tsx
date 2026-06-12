import React from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface KPICardProps {
  title: string;
  value: string | number;
  delta?: {
    value: string | number;
    trend: 'up' | 'down' | 'neutral';
  };
  loading?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function KPICard({ title, value, delta, loading, className, icon }: KPICardProps) {
  if (loading) {
    return (
      <div className={cn("bg-white border border-slate-200 rounded-xl p-6 shadow-sm animate-pulse", className)}>
        <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
        <div className="h-8 bg-slate-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-slate-200 rounded w-1/4 mt-4"></div>
      </div>
    );
  }

  return (
    <div className={cn("bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col group", className)}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-slate-500 tracking-tight">{title}</h3>
        {icon && <div className="text-slate-400 group-hover:text-indigo-500 transition-colors">{icon}</div>}
      </div>
      
      <div className="text-3xl font-bold tracking-tight text-slate-900 mt-1">{value}</div>
      
      {delta && (
        <div className="flex items-center gap-1.5 mt-auto pt-4">
          <div className={cn(
            "flex items-center text-xs font-medium px-1.5 py-0.5 rounded",
            delta.trend === 'up' ? "text-emerald-700 bg-emerald-50" : 
            delta.trend === 'down' ? "text-red-700 bg-red-50" : 
            "text-slate-600 bg-slate-100"
          )}>
            {delta.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
            {delta.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
            {delta.trend === 'neutral' && <Minus className="w-3 h-3 mr-1" />}
            {delta.value}
          </div>
          <span className="text-xs text-slate-500">vs. mois précédent</span>
        </div>
      )}
    </div>
  );
}
