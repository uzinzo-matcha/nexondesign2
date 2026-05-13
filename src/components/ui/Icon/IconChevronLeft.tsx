import { Icon, type IconProps } from "./Icon";

export function IconChevronLeft(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        transform="translate(6 2)"
        d="M10 20L0 10L10 0L11.775 1.775L3.55 10L11.775 18.225L10 20Z"
      />
    </Icon>
  );
}
