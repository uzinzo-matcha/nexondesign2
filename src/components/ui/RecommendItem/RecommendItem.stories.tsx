import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "../Badge";
import { RecommendItem } from "./RecommendItem";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=8-114";

const SAMPLE_IMAGE = "/images/showcase/recommend-thumb.png";

const meta = {
  title: "UI/RecommendItem",
  component: RecommendItem,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: "inline-radio",
      options: ["default", "hover"],
    },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    name: { control: "text" },
  },
  args: {
    imageSrc: SAMPLE_IMAGE,
    imageAlt: "게임 썸네일",
    name: "Game name",
    status: "default",
    badge: <Badge variant="pick">Pick</Badge>,
  },
} satisfies Meta<typeof RecommendItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { status: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const name = await canvas.findByText("Game name");
    await expect(name).toBeInTheDocument();
    await expect(canvas.getByText("Pick")).toBeInTheDocument();
  },
};

export const Hover: Story = {
  args: { status: "hover" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=8-111",
    },
  },
};

export const WithRecommendBadge: Story = {
  args: {
    badge: <Badge variant="recommend">추천</Badge>,
    name: "추천 게임",
  },
};

export const WithPickBadge: Story = {
  args: {
    badge: <Badge variant="pick">Pick</Badge>,
    name: "Pick 게임",
  },
};

export const WithUpdateBadge: Story = {
  args: {
    badge: <Badge variant="update">Update</Badge>,
    name: "Update 게임",
  },
};

export const WithoutBadge: Story = {
  args: {
    badge: undefined,
    name: "뱃지 없음",
  },
};

export const AllStatuses: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        alignItems: "flex-start",
      }}
    >
      <RecommendItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="default"
        name="default"
        badge={<Badge variant="pick">Pick</Badge>}
        status="default"
      />
      <RecommendItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="hover"
        name="hover"
        badge={<Badge variant="pick">Pick</Badge>}
        status="hover"
      />
    </div>
  ),
};
