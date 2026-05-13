import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "../components/ui/Badge";

const FIGMA_URL =
  "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=9-421";

const THUMB_1 = "/images/showcase/recommend-thumb.png";
const THUMB_2 = "/images/showcase/card-thumb.png";

function RecommendMetaElements() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        padding: "var(--spacing-2xl)",
        backgroundColor: "var(--color-background-white)",
        width: "fit-content",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-lg)",
        }}
      >
        <div
          style={{
            width: "300px",
            height: "200px",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <img
            src={THUMB_1}
            alt="recommend thumbnail 1"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
        <div
          style={{
            width: "300px",
            height: "200px",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <img
            src={THUMB_2}
            alt="recommend thumbnail 2"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
      <div>
        <Badge variant="update">Update</Badge>
      </div>
    </div>
  );
}

const meta = {
  title: "Docs/Recommend Meta Elements",
  component: RecommendMetaElements,
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
    docs: {
      description: {
        component:
          "Figma 'recommend Meta Elements' 섹션(9:421) 도큐먼트. recommend/card 컴포넌트가 사용하는 부속 요소(썸네일 300×200, Update 뱃지)를 한 화면에 모아 보여 줍니다. 새 컴포넌트가 아닌, 이미 구현된 Badge와 CardItem 내부 썸네일을 재사용합니다.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof RecommendMetaElements>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Figma 섹션 9:421을 그대로 재현한 도큐먼트 뷰. 상단에 300×200 썸네일 두 개, 하단에 Update 뱃지가 배치됩니다.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = await canvas.findByText("Update");
    await expect(badge).toBeInTheDocument();
    await expect(badge.className).toContain("badge--update");
    const thumbnails = canvas.getAllByRole("img");
    await expect(thumbnails).toHaveLength(2);
  },
};

export const UpdateBadgeOnly: Story = {
  name: "Update Badge (9:430)",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/xhtdCrRugHzyYktw9krumg/?node-id=9-430",
    },
    docs: {
      description: {
        story:
          'Update 뱃지 단독 — `<Badge variant="update">Update</Badge>` 와 동일합니다. `Badge` 컴포넌트에 이미 구현되어 있습니다.',
      },
    },
  },
  render: () => <Badge variant="update">Update</Badge>,
};

export const ThumbnailsOnly: Story = {
  name: "Thumbnails (9:419, 9:418)",
  parameters: {
    docs: {
      description: {
        story:
          "300×200 썸네일 두 개. `CardItem` 내부 `card-item__image > img` 와 동일한 사이즈/object-fit 규칙을 사용합니다.",
      },
    },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
      }}
    >
      <div style={{ width: "300px", height: "200px", overflow: "hidden" }}>
        <img
          src={THUMB_1}
          alt="thumbnail image 1"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div style={{ width: "300px", height: "200px", overflow: "hidden" }}>
        <img
          src={THUMB_2}
          alt="thumbnail image 2"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  ),
};
