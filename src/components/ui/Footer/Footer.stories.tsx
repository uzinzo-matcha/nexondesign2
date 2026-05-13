import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Footer } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=10-454";

const meta = {
  title: "UI/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
  },
  tags: ["autodocs"],
  argTypes: { onLinkClick: { action: "link-click" } },
  args: { onLinkClick: fn() },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const termsLink = await canvas.findByRole("link", { name: "이용약관" });
    await expect(termsLink).toBeVisible();
    await userEvent.click(termsLink);
    await expect(args.onLinkClick).toHaveBeenCalledWith("terms");

    await expect(canvas.getByText(/㈜넥슨코리아/)).toBeInTheDocument();
    await expect(
      canvas.getByText("© NEXON Korea Corporation All Rights Reserved."),
    ).toBeInTheDocument();
  },
};

export const OnLightBackground: Story = {
  decorators: [
    (Story) => (
      <div
        style={{
          background: "var(--color-background-grey)",
          padding: "var(--spacing-2xl)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};
