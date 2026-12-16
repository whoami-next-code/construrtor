"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "interactive" | "action";
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "elevated", hover = true, children, ...props }, ref) => {
    const baseStyles = "bg-surface-container border border-outline-variant rounded-[2px] transition-state-change ease-state-change";

    const variants = {
      elevated: "p-gutter-xl flex flex-col justify-between gap-gutter-lg",
      interactive: "overflow-hidden p-0",
      action: "p-gutter-xl flex flex-col gap-gutter-lg",
    };

    const hoverStyles = hover
      ? "hover:border-primary group"
      : "";

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], hoverStyles, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export { Card };