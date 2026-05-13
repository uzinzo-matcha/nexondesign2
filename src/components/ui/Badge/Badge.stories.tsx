import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "./Badge";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=8-49";

const meta = {
  title: "UI/Badge",
  component: Badge,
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
      options: ["recommend", "pick", "update"],
    },
    children: { control: "text" },
  },
  args: {
    variant: "recommend",
    children: "추천",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recommend: Story = {
  args: { variant: "recommend", children: "추천" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = await canvas.findByText("추천");
    await expect(badge).toBeInTheDocument();
    await expect(badge.className).toContain("badge--recommend");
  },
};

export const Pick: Story = {
  args: { variant: "pick", children: "Pick" },
};

export const Update: Story = {
  args: { variant: "update", children: "Update" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=9-430",
    },
  },
};

const variants = ["recommend", "pick", "update"] as const;
const sampleLabels: Record<(typeof variants)[number], string> = {
  recommend: "추천",
  pick: "Pick",
  update: "Update",
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-md)",
        alignItems: "center",
      }}
    >
      {variants.map((v) => (
        <Badge key={v} variant={v}>
          {sampleLabels[v]}
        </Badge>
      ))}
    </div>
  ),
};

export const OnThumbnail: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
      }}
    >
      {variants.map((v) => (
        <div
          key={v}
          style={{
            position: "relative",
            width: "153px",
            height: "192px",
            backgroundColor: "var(--color-grey-200)",
            borderRadius: "var(--spacing-xs)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "var(--spacing-xs)",
              left: "var(--spacing-xs)",
            }}
          >
            <Badge variant={v}>{sampleLabels[v]}</Badge>
          </div>
        </div>
      ))}
    </div>
  ),
};
