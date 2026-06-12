import { cn } from '@/lib/utils';

export function CompletenessScore({ score, className }: { score: number; className?: string }) {
  let color = "bg-green-500";
  if (score < 50) color = "bg-red-500";
  else if (score < 80) color = "bg-amber-500";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="w-16 h-2 bg-[var(--color-surface-2)] rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-semibold text-[var(--color-ink-700)]">{score}%</span>
    </div>
  );
}
