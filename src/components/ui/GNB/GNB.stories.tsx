import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { GNB } from "./GNB";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=7-1157";

const meta = {
  title: "UI/GNB",
  component: GNB,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    onMenuClick: { action: "menu-click" },
    onCardClick: { action: "card-click" },
    onLocationClick: { action: "location-click" },
    onSignUpClick: { action: "signup-click" },
    onLoginClick: { action: "login-click" },
  },
  args: {
    onMenuClick: fn(),
    onCardClick: fn(),
    onLocationClick: fn(),
    onSignUpClick: fn(),
    onLoginClick: fn(),
  },
} satisfies Meta<typeof GNB>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    const loginButton = await canvas.findByRole("button", { name: "로그인" });
    await expect(loginButton).toBeEnabled();
    await userEvent.click(loginButton);
    await expect(args.onLoginClick).toHaveBeenCalledTimes(1);

    const menuButton = await canvas.findByRole("button", { name: "메뉴 열기" });
    await userEvent.click(menuButton);
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);

    const signupButton = await canvas.findByRole("button", {
      name: "회원가입",
    });
    await userEvent.click(signupButton);
    await expect(args.onSignUpClick).toHaveBeenCalledTimes(1);
  },
};

export const OnGreyBackground: Story = {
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

export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
};
