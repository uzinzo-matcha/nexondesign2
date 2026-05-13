import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon } from "./Icon";
import { IconNewpage } from "./IconNewpage";
import { IconMenu } from "./IconMenu";
import { IconChevronLeft } from "./IconChevronLeft";
import { IconChevronRight } from "./IconChevronRight";
import { IconSearch } from "./IconSearch";
import { IconLocation } from "./IconLocation";
import { IconDesktop } from "./IconDesktop";
import { IconMobile } from "./IconMobile";
import { IconCard } from "./IconCard";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=5-1437";

const meta = {
  title: "UI/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: { control: { type: "number", min: 12, max: 96, step: 4 } },
    title: { control: "text" },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

const ICONS = [
  { name: "newpage", Component: IconNewpage },
  { name: "menu", Component: IconMenu },
  { name: "chevronLeft", Component: IconChevronLeft },
  { name: "search", Component: IconSearch },
  { name: "location", Component: IconLocation },
  { name: "chevronRight", Component: IconChevronRight },
  { name: "desktop", Component: IconDesktop },
  { name: "mobile", Component: IconMobile },
  { name: "card", Component: IconCard },
] as const;

export const Gallery: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(120px, 1fr))",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-xl)",
        color: "var(--color-text-primary)",
      }}
    >
      {ICONS.map(({ name, Component }) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-sm)",
            padding: "var(--spacing-md)",
            border: "1px solid var(--color-border-default)",
            borderRadius: "var(--radius-md)",
            background: "var(--color-bg-primary)",
          }}
        >
          <Component title={name} />
          <code style={{ fontSize: "var(--font-size-sm)" }}>{name}</code>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { name } of ICONS) {
      const node = await canvas.findByLabelText(name);
      await expect(node).toBeInTheDocument();
      await expect(node.tagName.toLowerCase()).toBe("svg");
    }
  },
};

export const Newpage: Story = {
  render: (args) => <IconNewpage {...args} />,
};

export const Menu: Story = {
  render: (args) => <IconMenu {...args} />,
};

export const ChevronLeft: Story = {
  render: (args) => <IconChevronLeft {...args} />,
};

export const ChevronRight: Story = {
  render: (args) => <IconChevronRight {...args} />,
};

export const Search: Story = {
  render: (args) => <IconSearch {...args} />,
};

export const Location: Story = {
  render: (args) => <IconLocation {...args} />,
};

export const Desktop: Story = {
  render: (args) => <IconDesktop {...args} />,
};

export const Mobile: Story = {
  render: (args) => <IconMobile {...args} />,
};

export const Card: Story = {
  render: (args) => <IconCard {...args} />,
};

export const Sizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-lg)",
        color: "var(--color-text-primary)",
      }}
    >
      <IconSearch size={16} />
      <IconSearch size={24} />
      <IconSearch size={32} />
      <IconSearch size={48} />
    </div>
  ),
};

export const ColorViaCurrentColor: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
        alignItems: "center",
      }}
    >
      <span style={{ color: "var(--color-text-primary)" }}>
        <IconLocation title="primary" />
      </span>
      <span style={{ color: "var(--color-text-secondary)" }}>
        <IconLocation title="secondary" />
      </span>
      <span style={{ color: "var(--color-brand-primary)" }}>
        <IconLocation title="brand" />
      </span>
      <span style={{ color: "var(--color-status-error)" }}>
        <IconLocation title="error" />
      </span>
    </div>
  ),
};

export const Accessible: Story = {
  render: (args) => <IconSearch title="검색" {...args} />,
  args: { size: 32 },
};
