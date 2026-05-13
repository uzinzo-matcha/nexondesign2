import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=7-1079";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "outline"],
    },
    size: {
      control: "inline-radio",
      options: ["lg", "md", "sm"],
    },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
  args: {
    children: "Button",
    variant: "primary",
    size: "lg",
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole("button", { name: "Button" });
    await expect(button).toBeEnabled();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Large: Story = {
  args: { size: "lg" },
};

export const Medium: Story = {
  args: { size: "md" },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

const variants = ["primary", "secondary", "outline"] as const;
const sizes = ["lg", "md", "sm"] as const;

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto repeat(3, 1fr)",
        rowGap: "var(--spacing-xl)",
        columnGap: "var(--spacing-2xl)",
        alignItems: "center",
        justifyItems: "start",
      }}
    >
      <div />
      {sizes.map((s) => (
        <div
          key={s}
          style={{
            fontFamily: "var(--font-family-base)",
            fontSize: "var(--text-b2-size)",
            color: "var(--color-text-secondary)",
          }}
        >
          {s.toUpperCase()}
        </div>
      ))}
      {variants.map((v) => (
        <>
          <div
            key={`${v}-label`}
            style={{
              fontFamily: "var(--font-family-base)",
              fontSize: "var(--text-b2-size)",
              color: "var(--color-text-secondary)",
            }}
          >
            {v}
          </div>
          {sizes.map((s) => (
            <Button key={`${v}-${s}`} variant={v} size={s}>
              Button
            </Button>
          ))}
        </>
      ))}
    </div>
  ),
};
