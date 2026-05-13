import "./Banner.css";
import defaultBannerImage from "@/assets/banner-mabinogi.png";

export interface BannerProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function Banner({
  src = defaultBannerImage,
  alt = "마비노기 모바일 - 달밤의 늑대인간 카카오톡 이모티콘 신규출시",
  className,
}: BannerProps) {
  const classes = ["banner", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <img className="banner__image" src={src} alt={alt} />
    </div>
  );
}
