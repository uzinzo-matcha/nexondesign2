import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/W23EjPT47H0GfZjVlsvTLt/?node-id=3-1036";

type SpacingToken = { name: string; varName: string; px: number };

const spacingTokens: SpacingToken[] = [
  { name: "spacing-none", varName: "--spacing-none", px: 0 },
  { name: "spacing-3xs", varName: "--spacing-3xs", px: 2 },
  { name: "spacing-xxs", varName: "--spacing-xxs", px: 4 },
  { name: "spacing-xs", varName: "--spacing-xs", px: 8 },
  { name: "spacing-sm", varName: "--spacing-sm", px: 12 },
  { name: "spacing-md", varName: "--spacing-md", px: 16 },
  { name: "spacing-lg", varName: "--spacing-lg", px: 20 },
  { name: "spacing-xl", varName: "--spacing-xl", px: 24 },
  { name: "spacing-2xl", varName: "--spacing-2xl", px: 32 },
  { name: "spacing-3xl", varName: "--spacing-3xl", px: 40 },
];

function SpacingRow({ token }: { token: SpacingToken }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "160px 80px 1fr",
        gap: "var(--spacing-md)",
        alignItems: "center",
        padding: "var(--spacing-sm) var(--spacing-md)",
        borderBottom: "1px solid var(--color-grey-100)",
      }}
    >
      <code
        style={{
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-bold)",
          color: "var(--color-text-primary)",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        {token.varName}
      </code>
      <span
        style={{
          fontSize: "var(--font-size-13)",
          color: "var(--color-text-secondary)",
        }}
      >
        {token.px}px
      </span>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          aria-label={`${token.name} bar`}
          style={{
            height: "24px",
            width: `var(${token.varName})`,
            minWidth: token.px === 0 ? "1px" : undefined,
            background: "var(--color-primary-500)",
            borderRadius: "4px",
          }}
        />
        {token.px === 0 && (
          <span
            style={{
              marginLeft: "var(--spacing-xs)",
              fontSize: "var(--font-size-11)",
              color: "var(--color-text-grey)",
            }}
          >
            (0 — 표시용 1px 라인)
          </span>
        )}
      </div>
    </div>
  );
}

function BoxDemo({ token }: { token: SpacingToken }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--spacing-xs)",
        padding: "var(--spacing-sm)",
        border: "1px solid var(--color-grey-200)",
        borderRadius: "8px",
        background: "var(--color-background-white)",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--color-grey-100)",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            width: `var(${token.varName})`,
            height: `var(${token.varName})`,
            minWidth: token.px === 0 ? "1px" : undefined,
            minHeight: token.px === 0 ? "1px" : undefined,
            background: "var(--color-primary-500)",
            borderRadius: "2px",
          }}
        />
      </div>
      <code
        style={{
          fontSize: "var(--font-size-11)",
          fontWeight: "var(--font-weight-bold)",
          color: "var(--color-text-primary)",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        {token.name}
      </code>
      <span
        style={{
          fontSize: "var(--font-size-11)",
          color: "var(--color-text-secondary)",
        }}
      >
        {token.px}px
      </span>
    </div>
  );
}

function SpacingTokens({ view }: { view: "bars" | "boxes" }) {
  if (view === "boxes") {
    return (
      <div
        style={{
          padding: "var(--spacing-lg)",
          fontFamily: "var(--font-family-base)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "var(--spacing-md)",
          }}
        >
          {spacingTokens.map((t) => (
            <BoxDemo key={t.varName} token={t} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        padding: "var(--spacing-lg)",
        fontFamily: "var(--font-family-base)",
      }}
    >
      <div
        style={{
          background: "var(--color-background-white)",
          border: "1px solid var(--color-grey-200)",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        {spacingTokens.map((t) => (
          <SpacingRow key={t.varName} token={t} />
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: "Tokens/Spacing",
  component: SpacingTokens,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `Spacing/*` 변수에서 추출한 스페이싱 토큰. 0 ~ 40px, 10단계.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    view: {
      control: { type: "radio" },
      options: ["bars", "boxes"],
    },
  },
} satisfies Meta<typeof SpacingTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bars: Story = {
  args: { view: "bars" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("--spacing-md")).toBeInTheDocument();
    await expect(await canvas.findByText("--spacing-3xl")).toBeInTheDocument();
  },
};

export const Boxes: Story = {
  args: { view: "boxes" },
};
