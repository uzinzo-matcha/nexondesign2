import logoNexon from "@/assets/logo-nexon.png";

export interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src={logoNexon}
      alt="NEXON"
      width={100}
      height={24}
      className={className}
    />
  );
}
