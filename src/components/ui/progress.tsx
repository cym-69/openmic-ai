import { cn } from "@/lib/utils";

export function Progress({
  value,
  className,
  tone = "live"
}: {
  value: number;
  className?: string;
  tone?: "live" | "success" | "tension" | "technical";
}) {
  const toneMap = {
    live: "bg-[var(--accent-live)]",
    success: "bg-[var(--accent-success)]",
    tension: "bg-[var(--accent-tension)]",
    technical: "bg-[var(--accent-technical)]"
  } as const;

  return (
    <div className={cn("h-2 rounded-full bg-[var(--surface-tertiary)]", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-300", toneMap[tone])}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
