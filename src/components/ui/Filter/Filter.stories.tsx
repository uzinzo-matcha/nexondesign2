import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Filter } from "./Filter";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=9-151";

const meta = {
  title: "UI/Filter",
  component: Filter,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    active: { control: "boolean" },
  },
  args: {
    label: "액션",
    active: false,
    onClick: fn(),
  },
} satisfies Meta<typeof Filter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "액션", active: false },
};

export const Active: Story = {
  args: { label: "액션", active: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /액션/i });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button.className).toContain("filter--active");
  },
};

const categories = [
  "전체",
  "RPG",
  "MMORPG",
  "FPS",
  "캐주얼",
  "스포츠",
] as const;

export const FilterGroup: Story = {
  name: "Group: single-select",
  parameters: { layout: "padded" },
  render: () => {
    const [selected, setSelected] = useState<string>("전체");
    return (
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-xxs)",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {categories.map((c) => (
          <Filter
            key={c}
            label={c}
            active={selected === c}
            onClick={() => setSelected(c)}
          />
        ))}
      </div>
    );
  },
};

export const OnDarkBackground: Story = {
  name: "Group on dark background",
  parameters: { layout: "fullscreen" },
  render: () => {
    const [selected, setSelected] = useState<string>("RPG");
    return (
      <div
        style={{
          padding: "var(--spacing-xl)",
          backgroundColor: "var(--color-grey-800)",
          minHeight: "120px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "var(--spacing-xxs)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {categories.map((c) => (
            <Filter
              key={c}
              label={c}
              active={selected === c}
              onClick={() => setSelected(c)}
            />
          ))}
        </div>
      </div>
    );
  },
};

export const ClickToggles: Story = {
  name: "Interaction: click fires onClick",
  args: { label: "MMORPG", active: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /mmorpg/i });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};
