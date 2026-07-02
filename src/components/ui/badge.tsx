import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-white text-zinc-950 hover:bg-zinc-100",
        secondary: "border-transparent bg-white/10 text-white hover:bg-white/20",
        destructive: "border-transparent bg-red-500/10 text-red-400 border border-red-500/20",
        warning: "border-transparent bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
        success: "border-transparent bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
        info: "border-transparent bg-blue-500/10 text-blue-400 border border-blue-500/20",
        outline: "text-zinc-400 border border-white/10 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
