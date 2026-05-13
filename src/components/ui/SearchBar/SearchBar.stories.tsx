import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=9-1652";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    onValueChange: { action: "value-change" },
    onSubmit: { action: "submit" },
  },
  args: {
    placeholder: "게임명 검색",
    disabled: false,
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toBeInTheDocument();
    await expect(input).toHaveAttribute("placeholder", "게임명 검색");
    await expect(input).toHaveValue("");
  },
};

export const Filled: Story = {
  args: {
    defaultValue: "메이플스토리",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toHaveValue("메이플스토리");
  },
};

export const Focus: Story = {
  parameters: {
    pseudo: { focusWithin: true },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    input.focus();
    await expect(input).toHaveFocus();
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "비활성 상태",
  },
};

export const TypeAndSubmit: Story = {
  args: {
    onSubmit: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await userEvent.type(input, "던전앤파이터");
    await expect(input).toHaveValue("던전앤파이터");
    const button = canvas.getByRole("button", { name: "검색" });
    await userEvent.click(button);
    await expect(args.onSubmit).toHaveBeenCalledWith("던전앤파이터");
  },
};

export const AllStates: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        alignItems: "flex-start",
      }}
    >
      <SearchBar placeholder="게임명 검색" />
      <SearchBar defaultValue="메이플스토리" />
      <SearchBar autoFocus placeholder="게임명 검색" />
    </div>
  ),
};

const ControlledExample = () => {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <SearchBar
        value={value}
        onValueChange={setValue}
        onSubmit={(v) => setSubmitted(v)}
      />
      <small style={{ color: "#666", fontSize: "12px" }}>
        value: <code>{value || "(empty)"}</code>
      </small>
      {submitted !== null && (
        <small style={{ color: "#026ce8", fontSize: "12px" }}>
          submitted: <code>{submitted}</code>
        </small>
      )}
    </div>
  );
};

export const Controlled: Story = {
  parameters: { layout: "padded" },
  render: () => <ControlledExample />,
};
