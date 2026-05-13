import { Icon, type IconProps } from "./Icon";

export function IconDesktop(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        transform="translate(2 3)"
        d="M6 18V17L8 15H2C1.45 15 0.979167 14.8042 0.5875 14.4125C0.195833 14.0208 0 13.55 0 13V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V13C20 13.55 19.8042 14.0208 19.4125 14.4125C19.0208 14.8042 18.55 15 18 15H12L14 17V18H6ZM2 10H18V2H2V10Z"
      />
    </Icon>
  );
}
