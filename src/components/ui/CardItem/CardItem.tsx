import { type HTMLAttributes } from "react";
import { Badge } from "../Badge";
import { IconDesktop, IconMobile } from "../Icon";
import "./CardItem.css";

export type CardItemStyle = "vertical" | "horizontal";
export type CardItemDevice = "desktop" | "mobile";

export interface CardItemProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "style"
> {
  imageSrc: string;
  imageAlt?: string;
  name: string;
  category?: string;
  style?: CardItemStyle;
  updateBadge?: boolean;
  devices?: CardItemDevice[];
}

export function CardItem({
  imageSrc,
  imageAlt = "",
  name,
  category,
  style = "vertical",
  updateBadge = false,
  devices = [],
  className,
  ...rest
}: CardItemProps) {
  const classes = ["card-item", `card-item--${style}`, className]
    .filter(Boolean)
    .join(" ");

  const hasMeta = updateBadge || devices.length > 0;

  return (
    <div className={classes} {...rest}>
      <div className="card-item__image">
        <img src={imageSrc} alt={imageAlt} />
      </div>
      <div className="card-item__info">
        <div className="card-item__text">
          <p className="card-item__name">{name}</p>
          {category ? <p className="card-item__category">{category}</p> : null}
        </div>
        {hasMeta ? (
          <div className="card-item__meta">
            {updateBadge ? (
              <Badge variant="update">Update</Badge>
            ) : (
              <span className="card-item__meta-spacer" aria-hidden="true" />
            )}
            {devices.length > 0 ? (
              <div className="card-item__devices">
                {devices.includes("desktop") ? (
                  <IconDesktop
                    size={20}
                    className="card-item__device-icon"
                    title="Desktop"
                  />
                ) : null}
                {devices.includes("mobile") ? (
                  <IconMobile
                    size={20}
                    className="card-item__device-icon"
                    title="Mobile"
                  />
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
