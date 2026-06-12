import { cn } from '@/lib/utils';
import { 
  PencilLine, CloudOff, Clock, GitCompare, CircleCheck, CircleX, 
  RotateCcw, TriangleAlert, CircleDot 
} from 'lucide-react';
import { DataStatus, AlertStatus } from '@/types';

interface StatusBadgeProps {
  status: DataStatus | AlertStatus;
  className?: string;
}

const statusConfig: Record<DataStatus | AlertStatus, { label: string; icon: any; colorClass: string; bgClass: string }> = {
  draft: { label: 'Brouillon', icon: PencilLine, colorClass: 'text-[var(--color-state-draft)]', bgClass: 'bg-[var(--color-state-draft-bg)]' },
  pending_sync: { label: 'En attente de réseau', icon: CloudOff, colorClass: 'text-[var(--color-state-pending)]', bgClass: 'bg-[var(--color-state-pending-bg)]' },
  staged: { label: 'À valider', icon: Clock, colorClass: 'text-[var(--color-state-staged)]', bgClass: 'bg-[var(--color-state-staged-bg)]' },
  conflict: { label: 'En conflit', icon: GitCompare, colorClass: 'text-[var(--color-state-conflict)]', bgClass: 'bg-[var(--color-state-conflict-bg)]' },
  validated: { label: 'Validé', icon: CircleCheck, colorClass: 'text-[var(--color-state-validated)]', bgClass: 'bg-[var(--color-state-validated-bg)]' },
  rejected: { label: 'Rejeté', icon: CircleX, colorClass: 'text-[var(--color-state-rejected)]', bgClass: 'bg-[var(--color-state-rejected-bg)]' },
  rolled_back: { label: 'Annulé (rollback)', icon: RotateCcw, colorClass: 'text-[var(--color-state-draft)]', bgClass: 'bg-[var(--color-state-draft-bg)]' },
  warning: { label: 'Alerte', icon: TriangleAlert, colorClass: 'text-[var(--color-state-warning)]', bgClass: 'bg-[var(--color-state-warning-bg)]' },
  recording: { label: 'Capture en cours', icon: CircleDot, colorClass: 'text-[var(--color-signal-recording)]', bgClass: 'bg-[var(--color-signal-recording-bg)]' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold text-[11px] uppercase tracking-wider whitespace-nowrap",
      config.bgClass,
      config.colorClass,
      className
    )}>
      <Icon className={cn("w-4 h-4", status === 'recording' && "animate-pulse")} />
      <span>{config.label}</span>
    </div>
  );
}
