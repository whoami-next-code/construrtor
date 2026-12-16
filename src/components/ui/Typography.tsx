"use client";

import {
  createElement,
  forwardRef,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type TypographyVariant =
  | "display-lg"
  | "display-lg-mobile"
  | "display-md"
  | "display-md-mobile"
  | "headline-lg"
  | "headline-lg-mobile"
  | "headline-md"
  | "title-lg"
  | "title-md"
  | "body-lg"
  | "body-md"
  | "label-lg"
  | "label-sm"
  | "stat-lg"
  | "stat-lg-mobile"
  | "stat-md";

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}

const variantClasses: Record<TypographyVariant, string> = {
  "display-lg": "font-display text-display-lg",
  "display-lg-mobile": "font-display text-display-lg-mobile",
  "display-md": "font-display text-display-md",
  "display-md-mobile": "font-display text-display-md-mobile",
  "headline-lg": "font-headline text-headline-lg",
  "headline-lg-mobile": "font-headline text-headline-lg-mobile",
  "headline-md": "font-headline text-headline-md",
  "title-lg": "font-title text-title-lg",
  "title-md": "font-title text-title-md",
  "body-lg": "font-body text-body-lg",
  "body-md": "font-body text-body-md",
  "label-lg": "font-label text-label-lg",
  "label-sm": "font-label text-label-sm",
  "stat-lg": "font-stat text-stat-lg tabular-nums",
  "stat-lg-mobile": "font-stat text-stat-lg-mobile tabular-nums",
  "stat-md": "font-stat text-stat-md tabular-nums",
};

const Typography = forwardRef<HTMLElement, TypographyProps>(
  ({ variant = "body-md", as = "p", className, children, ...props }, ref) => {
    return createElement(
      as,
      {
        ref,
        className: cn(variantClasses[variant], className),
        ...props,
      },
      children
    );
  }
);

Typography.displayName = "Typography";

export { Typography };

export const Display = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="display-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Display.displayName = "Display";

export const Headline = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="headline-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Headline.displayName = "Headline";

export const Title = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="title-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Title.displayName = "Title";

export const Body = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="body-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Body.displayName = "Body";

export const Label = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="label-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Label.displayName = "Label";

export const Stat = forwardRef<HTMLElement, Omit<TypographyProps, "variant">>(
  ({ className, children, ...props }, ref) => (
    <Typography ref={ref} variant="stat-lg" className={className} {...props}>
      {children}
    </Typography>
  )
);
Stat.displayName = "Stat";
