import type * as React from "react";
import { Slot } from "@/lib/slot";
import { cn } from "@/lib/utils";

// The primary button's hover from kumpan.se: a brand-hover circle with a soft 1.25rem edge grows in under
// the content on the site's spring, and shrinks out on a plain ease (the spring's overshoot would flash).
// ponytail: grows from the bottom centre; kumpan.se's HoverFill tracks the cursor's entry point, port it if wanted.
const hoverFill =
  "relative isolate overflow-hidden before:absolute before:top-full before:left-1/2 before:-z-10 before:aspect-square before:w-[calc(100%+6.5rem)] before:-translate-1/2 before:scale-0 before:bg-[radial-gradient(closest-side,var(--color-brand-hover)_calc(100%-1.25rem),transparent)] before:transition-transform before:duration-250 before:ease-in hover:before:scale-100 hover:before:duration-580 hover:before:ease-spring motion-reduce:before:transition-none";

const variantClasses = {
  default: `${hoverFill} bg-primary text-primary-foreground transition-[color,translate] duration-250 hover:text-brand-hover-foreground`,
  destructive:
    "bg-destructive/10 text-destructive transition-colors hover:bg-destructive/20",
  outline:
    "border border-border bg-background transition-colors hover:bg-border",
  secondary: "bg-muted transition-colors hover:bg-foreground/10",
  ghost: "transition-colors hover:bg-muted",
  link: "underline-offset-4 hover:underline",
} as const;

const sizeClasses = {
  default:
    "h-12 gap-2.5 rounded-[16px] px-4 text-base md:h-14 md:rounded-[20px] md:px-7 [&_svg:not([class*='size-'])]:size-5",
  sm: "h-10 gap-1.5 rounded-xl px-3.5 text-sm md:h-11 md:px-4 md:text-base [&_svg:not([class*='size-'])]:size-4",
  icon: "size-10 rounded-xl md:size-11 [&_svg:not([class*='size-'])]:size-5",
  link: "h-auto px-0 py-2 [&_svg:not([class*='size-'])]:size-5",
} as const;

const baseClasses =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-medium " +
  "active:translate-y-px " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "aria-invalid:border-destructive " +
  "[&_svg]:pointer-events-none [&_svg]:shrink-0";

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}) {
  const classes = buttonVariants({ variant, size, className });
  const Comp = asChild ? Slot : "button";

  return <Comp data-slot="button" className={classes} {...(props as object)} />;
}
