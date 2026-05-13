import type { HTMLAttributes } from "react";
import { Button } from "../Button";
import { IconCard, IconLocation, IconMenu } from "../Icon";
import { Logo } from "../Logo";
import "./GNB.css";

export interface GNBProps extends Omit<HTMLAttributes<HTMLElement>, "onClick"> {
  onMenuClick?: () => void;
  onCardClick?: () => void;
  onLocationClick?: () => void;
  onSignUpClick?: () => void;
  onLoginClick?: () => void;
}

export function GNB({
  onMenuClick,
  onCardClick,
  onLocationClick,
  onSignUpClick,
  onLoginClick,
  className,
  ...rest
}: GNBProps) {
  const classes = ["gnb", className].filter(Boolean).join(" ");

  return (
    <header className={classes} {...rest}>
      <div className="gnb__group gnb__group--left">
        <button
          type="button"
          className="gnb__menu"
          aria-label="메뉴 열기"
          onClick={onMenuClick}
        >
          <IconMenu className="gnb__icon" />
          <span className="gnb__menu-label">메뉴</span>
        </button>
      </div>

      <Logo className="gnb__logo" />

      <div className="gnb__group gnb__group--right">
        <button
          type="button"
          className="gnb__icon-button"
          aria-label="결제 수단"
          onClick={onCardClick}
        >
          <IconCard className="gnb__icon" />
        </button>
        <button
          type="button"
          className="gnb__icon-button"
          aria-label="위치 설정"
          onClick={onLocationClick}
        >
          <IconLocation className="gnb__icon" />
        </button>
        <button type="button" className="gnb__signup" onClick={onSignUpClick}>
          회원가입
        </button>
        <Button variant="outline" size="md" onClick={onLoginClick}>
          로그인
        </Button>
      </div>
    </header>
  );
}
