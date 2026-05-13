import { Icon, type IconProps } from "./Icon";

export function IconChevronRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        transform="translate(6.25 2)"
        d="M1.775 20L0 18.225L8.225 10L0 1.775L1.775 0L11.775 10L1.775 20Z"
      />
    </Icon>
  );
}
