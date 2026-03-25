import { Progress } from "@/components/ui/progress";

export function TraitBars({
  items
}: {
  items: Array<{ label: string; value: number; tone?: "live" | "success" | "tension" | "technical" }>;
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--text-secondary)]">{item.label}</span>
            <span className="font-medium text-[var(--text-primary)]">{Math.round(item.value)}</span>
          </div>
          <Progress value={item.value} tone={item.tone ?? "live"} />
        </div>
      ))}
    </div>
  );
}
