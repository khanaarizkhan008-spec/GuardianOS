import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 disabled:pointer-events-none disabled:opacity-50 group select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-zinc-950 hover:bg-zinc-100 shadow-[0_4px_20px_rgba(255,255,255,0.1)] border border-white/20",
        secondary:
          "bg-white/[0.04] text-white hover:bg-white/[0.08] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]",
        danger:
          "bg-red-600/90 text-white hover:bg-red-600 border border-red-500/20 shadow-[0_4px_20px_rgba(239,68,68,0.2)]",
        ghost: "text-zinc-400 hover:text-white hover:bg-white/[0.03]",
        link: "text-white underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 rounded-full",
        sm: "h-9 px-4 rounded-full text-xs",
        lg: "h-12 px-8 rounded-full text-base",
        icon: "h-10 w-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  icon,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      <span className="flex items-center gap-2">
        {children}
        {icon && (
          <span className="ml-1 w-6 h-6 rounded-full bg-zinc-950/10 dark:bg-white/10 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-white/20">
            {icon}
          </span>
        )}
      </span>
    </Comp>
  );
}
