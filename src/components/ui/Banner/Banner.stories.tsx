import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Banner } from "./Banner";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=45-328";

const meta = {
  title: "UI/Banner",
  component: Banner,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = await canvas.findByRole("img");
    await expect(img).toBeInTheDocument();
    await expect(img.getAttribute("alt")).toBeTruthy();
  },
};

export const CustomAlt: Story = {
  args: {
    alt: "프로모션 배너",
  },
};

export const Constrained: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div style={{ maxWidth: "960px" }}>
      <Banner {...args} />
    </div>
  ),
};
