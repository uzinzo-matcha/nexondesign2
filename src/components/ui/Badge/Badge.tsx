import { type HTMLAttributes, type ReactNode } from "react";
import "./Badge.css";

export type BadgeVariant = "recommend" | "pick" | "update";

export interface BadgeProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  variant?: BadgeVariant;
  children: ReactNode;
}

export function Badge({
  variant = "recommend",
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = ["badge", `badge--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}
