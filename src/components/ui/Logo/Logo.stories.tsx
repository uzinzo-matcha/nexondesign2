import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const meta = {
  title: "UI/Logo",
  component: Logo,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/W23EjPT47H0GfZjVlsvTLt/?node-id=6-1248",
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = await canvas.findByAltText("NEXON");
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute("width", "100");
    await expect(img).toHaveAttribute("height", "24");
  },
};

export const Small: Story = {
  args: {
    className: "h-4 w-auto",
  },
};

export const Large: Story = {
  args: {
    className: "h-12 w-auto",
  },
};

export const OnWhiteBackground: Story = {
  decorators: [
    (Story) => (
      <div
        style={{
          padding: "var(--spacing-2xl)",
          background: "var(--color-background-white)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const OnGreyBackground: Story = {
  decorators: [
    (Story) => (
      <div
        style={{
          padding: "var(--spacing-2xl)",
          background: "var(--color-background-grey)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};
