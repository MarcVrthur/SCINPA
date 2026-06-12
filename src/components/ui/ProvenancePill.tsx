import { MonoValue } from "./MonoValue";

interface ProvenancePillProps {
  author: string;
  date: string;
  device: string;
}

export function ProvenancePill({ author, date, device }: ProvenancePillProps) {
  return (
    <div className="inline-flex items-center gap-2 text-xs text-[var(--color-ink-400)]">
      <span>{author}</span>
      <span>•</span>
      <MonoValue className="text-xs">{date}</MonoValue>
      <span>•</span>
      <span>{device}</span>
    </div>
  );
}
