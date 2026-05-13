import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { SwiperPagenation } from "./SwiperPagenation";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=7-1158";

const SLIDES = [
  { gameName: "메이플스토리", eventName: "여름 업데이트 사전 예약" },
  { gameName: "던전앤파이터", eventName: "신규 캐릭터 출시" },
  { gameName: "FC 온라인", eventName: "월드컵 시즌 패스" },
  { gameName: "블루 아카이브", eventName: "신규 학원 이벤트 안내" },
] as const;

const DARK_BG_DECORATOR = (Story: () => React.ReactNode) => (
  <div
    style={{
      padding: "var(--spacing-xl)",
      background: "var(--color-grey-800)",
    }}
  >
    <Story />
  </div>
);

const meta = {
  title: "UI/SwiperPagenation",
  component: SwiperPagenation,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  tags: ["autodocs"],
  decorators: [DARK_BG_DECORATOR],
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "active"],
    },
    gameName: { control: "text" },
    eventName: { control: "text" },
    onClick: { action: "clicked" },
  },
  args: {
    gameName: "game name",
    eventName: "event name",
    state: "default",
  },
} satisfies Meta<typeof SwiperPagenation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { state: "default" },
};

export const Active: Story = {
  args: { state: "active" },
};

export const LongEventName: Story = {
  args: {
    state: "active",
    eventName: "엄청 긴 이벤트 이름이 들어왔을 때 말줄임 처리 동작 확인",
  },
};

export const Clickable: Story = {
  args: {
    state: "default",
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole("button", { name: /event name/i });
    await userEvent.click(trigger);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const List: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const [activeIndex, setActiveIndex] = useState(0);
    return (
      <div style={{ display: "flex", gap: "var(--spacing-xxs)" }}>
        {SLIDES.map((slide, index) => (
          <SwiperPagenation
            key={slide.gameName}
            gameName={slide.gameName}
            eventName={slide.eventName}
            state={index === activeIndex ? "active" : "default"}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    );
  },
};
