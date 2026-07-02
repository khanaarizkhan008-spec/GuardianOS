import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  outerClassName?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

export function Card({
  className,
  outerClassName,
  innerClassName,
  children,
  ...props
}: CardProps) {
  // Doppelrand Nested Bezel Architecture
  return (
    <div
      className={cn(
        "p-1.5 rounded-[1.75rem] border border-white/5 bg-white/[0.02] backdrop-blur-xl shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
        outerClassName
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full w-full p-6 rounded-[calc(1.75rem-0.375rem)] bg-[#09090b]/80 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)] flex flex-col justify-between overflow-hidden",
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 mb-4", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-none tracking-tight text-white/95",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-xs text-zinc-400 font-normal leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-sm text-zinc-300", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center pt-4 mt-auto border-t border-white/[0.05]", className)}
      {...props}
    />
  );
}
