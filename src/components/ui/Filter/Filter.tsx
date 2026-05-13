import { type ButtonHTMLAttributes } from "react";
import "./Filter.css";

export interface FilterProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  label: string;
  active?: boolean;
}

export function Filter({
  label,
  active = false,
  className,
  type = "button",
  ...rest
}: FilterProps) {
  const classes = ["filter", active && "filter--active", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} aria-pressed={active} {...rest}>
      {label}
    </button>
  );
}
