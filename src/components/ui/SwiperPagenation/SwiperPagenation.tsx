import {
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEventHandler,
} from "react";
import "./SwiperPagenation.css";

export type SwiperPagenationState = "default" | "active";

interface SwiperPagenationBaseProps {
  gameName: string;
  eventName: string;
  state?: SwiperPagenationState;
  className?: string;
}

interface ClickableProps
  extends
    SwiperPagenationBaseProps,
    Omit<
      ButtonHTMLAttributes<HTMLButtonElement>,
      "onClick" | "className" | "children" | "type"
    > {
  onClick: MouseEventHandler<HTMLButtonElement>;
}

interface StaticProps
  extends
    SwiperPagenationBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, "onClick" | "className" | "children"> {
  onClick?: undefined;
}

export type SwiperPagenationProps = ClickableProps | StaticProps;

export function SwiperPagenation({
  gameName,
  eventName,
  state = "default",
  className,
  onClick,
  ...rest
}: SwiperPagenationProps) {
  const classes = [
    "swiper-pagenation",
    `swiper-pagenation--${state}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="swiper-pagenation__game-name">{gameName}</span>
      <span className="swiper-pagenation__event-name">{eventName}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        aria-pressed={state === "active"}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={classes}
      aria-current={state === "active" ? "true" : undefined}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    >
      {content}
    </div>
  );
}
