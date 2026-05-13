import type { SVGProps, ReactNode } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "fill"> {
  size?: number | string;
  title?: string;
  children?: ReactNode;
}

export function Icon({
  size = 24,
  title,
  children,
  role,
  "aria-hidden": ariaHiddenProp,
  ...props
}: IconProps) {
  const hasLabel = Boolean(title);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role={role ?? (hasLabel ? "img" : undefined)}
      aria-hidden={ariaHiddenProp ?? (hasLabel ? undefined : true)}
      aria-label={hasLabel ? title : undefined}
      {...props}
    >
      {hasLabel ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
