import type { HTMLAttributes } from "react";
import "./Footer.css";

export interface FooterLink {
  key: string;
  label: string;
  href?: string;
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  primaryLinks?: FooterLink[];
  secondaryLinks?: FooterLink[];
  companyInfo?: string[];
  copyright?: string;
  onLinkClick?: (key: string) => void;
}

const DEFAULT_PRIMARY_LINKS: FooterLink[] = [
  { key: "terms", label: "이용약관" },
  { key: "privacy", label: "개인정보처리방침" },
  { key: "youth", label: "청소년보호정책" },
  { key: "game-ip", label: "게임IP사용가이드" },
  { key: "play-time", label: "게임시간선택제" },
  { key: "support", label: "고객센터" },
  { key: "all-services", label: "전체서비스" },
];

const DEFAULT_SECONDARY_LINKS: FooterLink[] = [
  { key: "about", label: "회사소개" },
  { key: "careers", label: "채용안내" },
  { key: "ethics", label: "윤리경영" },
  { key: "brand", label: "넥슨브랜드가이드" },
  { key: "ads", label: "광고문의" },
  { key: "pcbang", label: "넥슨PC방" },
  { key: "essential", label: "넥슨에센셜" },
];

const DEFAULT_COMPANY_INFO = [
  "㈜넥슨코리아 대표이사 강대현·김정욱 경기도 성남시 분당구 판교로 256번길 7 전화 : 1588-7701 팩스 : 0502-258-8322",
  "E-mail : contact-us@nexon.co.kr 사업자등록번호 : 220-87-17483호 통신판매업 신고번호 : 제2013-경기성남-1659호 사업자정보확인",
];

const DEFAULT_COPYRIGHT = "© NEXON Korea Corporation All Rights Reserved.";

export function Footer({
  primaryLinks = DEFAULT_PRIMARY_LINKS,
  secondaryLinks = DEFAULT_SECONDARY_LINKS,
  companyInfo = DEFAULT_COMPANY_INFO,
  copyright = DEFAULT_COPYRIGHT,
  onLinkClick,
  className,
  ...rest
}: FooterProps) {
  const classes = ["footer", className].filter(Boolean).join(" ");

  const renderLinks = (
    links: FooterLink[],
    variant: "primary" | "secondary",
  ) => (
    <ul className={`footer__links footer__links--${variant}`}>
      {links.map((link, index) => (
        <li key={link.key} className="footer__link-item">
          {index > 0 && <span className="footer__divider" aria-hidden="true" />}
          <a
            href={link.href ?? "#"}
            className="footer__link"
            onClick={(event) => {
              if (!link.href) event.preventDefault();
              onLinkClick?.(link.key);
            }}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className={classes} {...rest}>
      {renderLinks(primaryLinks, "primary")}
      {renderLinks(secondaryLinks, "secondary")}
      <p className="footer__info">
        {companyInfo.map((line, idx) => (
          <span key={idx} className="footer__info-line">
            {line}
          </span>
        ))}
      </p>
      <p className="footer__copyright">{copyright}</p>
    </footer>
  );
}
