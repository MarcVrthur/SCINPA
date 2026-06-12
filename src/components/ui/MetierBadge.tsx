import { cn } from '@/lib/utils';
import { ProducerStatus } from '@/types';

interface MetierBadgeProps {
  status: ProducerStatus;
  className?: string;
}

export function MetierBadge({ status, className }: MetierBadgeProps) {
  const configs: Record<ProducerStatus, string> = {
    'Actif': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Inactif': 'bg-slate-100 text-slate-700 border-slate-200',
    'Décédé': 'bg-zinc-800 text-zinc-100 border-zinc-700',
    'Sorti': 'bg-orange-100 text-orange-800 border-orange-200',
  };

  return (
    <span className={cn("px-2 py-0.5 rounded text-xs font-semibold border", configs[status], className)}>
      {status}
    </span>
  );
}
