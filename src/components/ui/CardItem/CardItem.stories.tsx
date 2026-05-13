import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CardItem } from "./CardItem";

const FIGMA_BASE =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=";

const SAMPLE_IMAGE = "/images/showcase/card-thumb.png";

const meta = {
  title: "UI/CardItem",
  component: CardItem,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: `${FIGMA_BASE}9-597`,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    style: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    name: { control: "text" },
    category: { control: "text" },
    updateBadge: { control: "boolean" },
    devices: {
      control: "check",
      options: ["desktop", "mobile"],
    },
  },
  args: {
    imageSrc: SAMPLE_IMAGE,
    imageAlt: "게임 썸네일",
    name: "Game name",
    category: "Category",
    style: "vertical",
    updateBadge: true,
    devices: ["desktop", "mobile"],
  },
} satisfies Meta<typeof CardItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultVertical: Story = {
  args: { style: "vertical" },
  parameters: {
    design: { type: "figma", url: `${FIGMA_BASE}9-563` },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const name = await canvas.findByText("Game name");
    await expect(name).toBeInTheDocument();
    await expect(canvas.getByText("Category")).toBeInTheDocument();
    await expect(canvas.getByText("Update")).toBeInTheDocument();
  },
};

export const HoverVertical: Story = {
  args: { style: "vertical" },
  parameters: {
    design: { type: "figma", url: `${FIGMA_BASE}9-581` },
    docs: {
      description: {
        story:
          "CSS `:hover` 상태. 카드에 마우스를 올리면 shadow와 이미지 scale(1.1)이 적용됩니다.",
      },
    },
  },
};

export const DefaultHorizontal: Story = {
  args: { style: "horizontal" },
  parameters: {
    design: { type: "figma", url: `${FIGMA_BASE}9-630` },
  },
};

export const HoverHorizontal: Story = {
  args: { style: "horizontal" },
  parameters: {
    design: { type: "figma", url: `${FIGMA_BASE}9-642` },
    docs: {
      description: {
        story:
          "CSS `:hover` 상태. 카드에 마우스를 올리면 shadow와 이미지 scale(1.1)이 적용됩니다.",
      },
    },
  },
};

export const WithoutUpdateBadge: Story = {
  args: {
    updateBadge: false,
    devices: ["desktop"],
  },
};

export const DesktopOnly: Story = {
  args: {
    devices: ["desktop"],
    updateBadge: false,
  },
};

export const MobileOnly: Story = {
  args: {
    devices: ["mobile"],
    updateBadge: false,
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, max-content)",
        gap: "var(--spacing-2xl)",
        alignItems: "flex-start",
      }}
    >
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="vertical default"
        name="Vertical Default"
        category="Action"
        style="vertical"
        updateBadge
        devices={["desktop", "mobile"]}
      />
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="vertical without badge"
        name="Vertical No Badge"
        category="RPG"
        style="vertical"
        devices={["desktop"]}
      />
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="horizontal default"
        name="Horizontal Default"
        category="Adventure"
        style="horizontal"
        updateBadge
        devices={["desktop", "mobile"]}
      />
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="horizontal without badge"
        name="Horizontal No Badge"
        category="Strategy"
        style="horizontal"
        devices={["mobile"]}
      />
    </div>
  ),
};
