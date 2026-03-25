import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
  ...props
}: {
  children: ReactNode;
  tone?: "neutral" | "live" | "success" | "tension" | "technical";
  className?: string;
} & HTMLAttributes<HTMLSpanElement>) {
  const tones = {
    neutral: "bg-[var(--surface-secondary)] text-[var(--text-secondary)]",
    live: "bg-[rgba(213,159,101,0.18)] text-[var(--accent-live)]",
    success: "bg-[rgba(143,174,141,0.18)] text-[var(--accent-success)]",
    tension: "bg-[rgba(201,124,115,0.18)] text-[var(--accent-tension)]",
    technical: "bg-[rgba(114,119,166,0.16)] text-[var(--accent-technical)]"
  } as const;

  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
