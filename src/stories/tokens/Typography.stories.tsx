import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/W23EjPT47H0GfZjVlsvTLt/?node-id=3-1036";

const SAMPLE_TEXT = "디자인 시스템 The quick brown fox 0123456789";

type TypeStyle = {
  name: string;
  varPrefix: string;
  sizePx: number;
  lineHeightPx: number;
  weight: 400 | 700;
  letterSpacing: number;
};

const typeStyles: TypeStyle[] = [
  {
    name: "H1Headline",
    varPrefix: "--text-h1",
    sizePx: 28,
    lineHeightPx: 32,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "H2Headline",
    varPrefix: "--text-h2",
    sizePx: 24,
    lineHeightPx: 28,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "S1Subtitle",
    varPrefix: "--text-s1",
    sizePx: 18,
    lineHeightPx: 20,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "S2Subtitle",
    varPrefix: "--text-s2",
    sizePx: 16,
    lineHeightPx: 20,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "B1Body",
    varPrefix: "--text-b1",
    sizePx: 15,
    lineHeightPx: 18,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "B2Body",
    varPrefix: "--text-b2",
    sizePx: 14,
    lineHeightPx: 16,
    weight: 400,
    letterSpacing: 0,
  },
  {
    name: "B3Body",
    varPrefix: "--text-b3",
    sizePx: 14,
    lineHeightPx: 16,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "B4Body",
    varPrefix: "--text-b4",
    sizePx: 13,
    lineHeightPx: 16,
    weight: 700,
    letterSpacing: 0,
  },
  {
    name: "B5Body",
    varPrefix: "--text-b5",
    sizePx: 12,
    lineHeightPx: 14,
    weight: 400,
    letterSpacing: 0,
  },
  {
    name: "C1Caption",
    varPrefix: "--text-c1",
    sizePx: 11,
    lineHeightPx: 16,
    weight: 400,
    letterSpacing: -0.3,
  },
  {
    name: "C2Caption",
    varPrefix: "--text-c2",
    sizePx: 10,
    lineHeightPx: 16,
    weight: 400,
    letterSpacing: -0.3,
  },
];

function applyTypeStyle(prefix: string): CSSProperties {
  return {
    fontFamily: `var(${prefix}-family)`,
    fontSize: `var(${prefix}-size)`,
    lineHeight: `var(${prefix}-line-height)`,
    fontWeight: `var(${prefix}-weight)` as CSSProperties["fontWeight"],
    letterSpacing: `var(${prefix}-letter-spacing)`,
    color: "var(--color-text-primary)",
    margin: 0,
  };
}

function CompositeRow({ style }: { style: TypeStyle }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "160px 1fr 200px",
        gap: "var(--spacing-md)",
        alignItems: "baseline",
        padding: "var(--spacing-md)",
        borderBottom: "1px solid var(--color-grey-100)",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "var(--font-size-13)",
            fontWeight: "var(--font-weight-bold)",
            color: "var(--color-text-primary)",
          }}
        >
          {style.name}
        </div>
        <code
          style={{
            fontSize: "var(--font-size-11)",
            color: "var(--color-text-secondary)",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          {style.varPrefix}-*
        </code>
      </div>
      <p style={applyTypeStyle(style.varPrefix)}>{SAMPLE_TEXT}</p>
      <code
        style={{
          fontSize: "var(--font-size-11)",
          color: "var(--color-text-grey)",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          lineHeight: "var(--line-height-16)",
        }}
      >
        {style.sizePx}/{style.lineHeightPx} · w{style.weight}
        {style.letterSpacing !== 0 && ` · ls ${style.letterSpacing}`}
      </code>
    </div>
  );
}

type SizeToken = { px: number; varName: string };
const sizeTokens: SizeToken[] = [
  { px: 10, varName: "--font-size-10" },
  { px: 11, varName: "--font-size-11" },
  { px: 12, varName: "--font-size-12" },
  { px: 13, varName: "--font-size-13" },
  { px: 14, varName: "--font-size-14" },
  { px: 15, varName: "--font-size-15" },
  { px: 16, varName: "--font-size-16" },
  { px: 18, varName: "--font-size-18" },
  { px: 24, varName: "--font-size-24" },
  { px: 28, varName: "--font-size-28" },
];

function PrimitiveSizeRow({ token }: { token: SizeToken }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "160px 60px 1fr",
        gap: "var(--spacing-md)",
        alignItems: "baseline",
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
      <p
        style={{
          fontFamily: "var(--font-family-base)",
          fontSize: `var(${token.varName})`,
          color: "var(--color-text-primary)",
          margin: 0,
        }}
      >
        {SAMPLE_TEXT}
      </p>
    </div>
  );
}

function TypographyTokens({ mode }: { mode: "composite" | "primitive" }) {
  if (mode === "primitive") {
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
          {sizeTokens.map((t) => (
            <PrimitiveSizeRow key={t.varName} token={t} />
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
        {typeStyles.map((s) => (
          <CompositeRow key={s.varPrefix} style={s} />
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: "Tokens/Typography",
  component: TypographyTokens,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `Type/*` composite와 font-size primitive 토큰. " +
          "Composite는 family/size/line-height/weight/letter-spacing 5개 속성을 함께 적용해야 합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: { type: "radio" },
      options: ["composite", "primitive"],
    },
  },
} satisfies Meta<typeof TypographyTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composite: Story = {
  args: { mode: "composite" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("H1Headline")).toBeInTheDocument();
    await expect(await canvas.findByText("C2Caption")).toBeInTheDocument();
  },
};

export const PrimitiveSizes: Story = {
  args: { mode: "primitive" },
};
