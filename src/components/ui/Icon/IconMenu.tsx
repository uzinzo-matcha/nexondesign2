import { Icon, type IconProps } from "./Icon";

export function IconMenu(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        transform="translate(3 5)"
        d="M0 2V0H18V2H0ZM0 14V12H18V14H0ZM0 8V6H18V8H0Z"
      />
    </Icon>
  );
}
