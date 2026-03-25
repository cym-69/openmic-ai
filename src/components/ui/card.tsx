import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-primary)] shadow-[var(--shadow-card)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-start justify-between gap-4 p-5 pb-3", className)}>{children}</div>;
}

export function CardTitle({
  className,
  children
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-lg font-medium text-[var(--text-primary)]", className)}>{children}</h3>;
}

export function CardDescription({
  className,
  children
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-[var(--text-secondary)]", className)}>{children}</p>;
}

export function CardContent({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5 pt-0", className)}>{children}</div>;
}
