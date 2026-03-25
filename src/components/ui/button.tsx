import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[14px] text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(114,119,166,0.12)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[var(--text-primary)] px-4 py-2.5 text-[var(--surface-primary)] hover:bg-[#2C2621]",
        secondary: "border border-[var(--border-soft)] bg-[var(--surface-secondary)] px-4 py-2.5 text-[var(--text-primary)] hover:bg-[var(--surface-tertiary)]",
        ghost: "px-3 py-2 text-[var(--text-secondary)] hover:bg-white/40 hover:text-[var(--text-primary)]"
      },
      size: {
        sm: "h-9",
        md: "h-11",
        lg: "h-12 px-5"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
