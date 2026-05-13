import { Icon, type IconProps } from "./Icon";

export function IconNewpage(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        transform="translate(5 5)"
        d="M1.4 13L0 11.6L9.6 2H1V0H13V12H11V3.4L1.4 13Z"
      />
    </Icon>
  );
}
