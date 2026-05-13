import { type HTMLAttributes, type ReactNode } from "react";
import "./RecommendItem.css";

export type RecommendItemStatus = "default" | "hover";

export interface RecommendItemProps extends HTMLAttributes<HTMLDivElement> {
  imageSrc: string;
  imageAlt?: string;
  name: ReactNode;
  badge?: ReactNode;
  status?: RecommendItemStatus;
}

export function RecommendItem({
  imageSrc,
  imageAlt = "",
  name,
  badge,
  status = "default",
  className,
  ...rest
}: RecommendItemProps) {
  const classes = [
    "recommend-item",
    status === "hover" && "recommend-item--hover",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      <div className="recommend-item__image">
        <img src={imageSrc} alt={imageAlt} />
      </div>
      <div className="recommend-item__info">
        {badge ? <div className="recommend-item__badge">{badge}</div> : null}
        <p className="recommend-item__name">{name}</p>
      </div>
    </div>
  );
}
