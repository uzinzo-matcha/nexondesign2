import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/W23EjPT47H0GfZjVlsvTLt/?node-id=3-1036";

type Swatch = { name: string; varName: string; value?: string };

const primitiveGroups: { title: string; swatches: Swatch[] }[] = [
  {
    title: "Primary",
    swatches: [
      { name: "primary/50", varName: "--color-primary-50", value: "#e6f1ff" },
      { name: "primary/100", varName: "--color-primary-100", value: "#b1d5ff" },
      { name: "primary/200", varName: "--color-primary-200", value: "#8bc0ff" },
      { name: "primary/300", varName: "--color-primary-300", value: "#55a4ff" },
      { name: "primary/400", varName: "--color-primary-400", value: "#3592ff" },
      { name: "primary/500", varName: "--color-primary-500", value: "#0277ff" },
      { name: "primary/600", varName: "--color-primary-600", value: "#026ce8" },
      { name: "primary/700", varName: "--color-primary-700", value: "#0154b5" },
      { name: "primary/800", varName: "--color-primary-800", value: "#01418c" },
      { name: "primary/900", varName: "--color-primary-900", value: "#01326b" },
    ],
  },
  {
    title: "Yellow",
    swatches: [
      { name: "yellow/50", varName: "--color-yellow-50", value: "#fdf2e9" },
      { name: "yellow/100", varName: "--color-yellow-100", value: "#f9d6bc" },
      { name: "yellow/200", varName: "--color-yellow-200", value: "#f7c29c" },
      { name: "yellow/300", varName: "--color-yellow-300", value: "#f3a66e" },
      { name: "yellow/400", varName: "--color-yellow-400", value: "#f19552" },
      { name: "yellow/500", varName: "--color-yellow-500", value: "#ed7a27" },
      { name: "yellow/600", varName: "--color-yellow-600", value: "#d86f23" },
      { name: "yellow/700", varName: "--color-yellow-700", value: "#a8571c" },
      { name: "yellow/800", varName: "--color-yellow-800", value: "#824315" },
      { name: "yellow/900", varName: "--color-yellow-900", value: "#643310" },
    ],
  },
  {
    title: "Blue",
    swatches: [
      { name: "blue/50", varName: "--color-blue-50", value: "#e6fbfb" },
      { name: "blue/100", varName: "--color-blue-100", value: "#b0f4f1" },
      { name: "blue/200", varName: "--color-blue-200", value: "#8aeeeb" },
      { name: "blue/300", varName: "--color-blue-300", value: "#54e7e2" },
      { name: "blue/400", varName: "--color-blue-400", value: "#33e2dc" },
      { name: "blue/500", varName: "--color-blue-500", value: "#00dbd3" },
      { name: "blue/600", varName: "--color-blue-600", value: "#00c7c0" },
      { name: "blue/700", varName: "--color-blue-700", value: "#009b96" },
      { name: "blue/800", varName: "--color-blue-800", value: "#007874" },
      { name: "blue/900", varName: "--color-blue-900", value: "#005c59" },
    ],
  },
  {
    title: "Green",
    swatches: [
      { name: "green/50", varName: "--color-green-50", value: "#eafbf2" },
      { name: "green/100", varName: "--color-green-100", value: "#bef3d6" },
      { name: "green/200", varName: "--color-green-200", value: "#9eedc3" },
      { name: "green/300", varName: "--color-green-300", value: "#72e4a7" },
      { name: "green/400", varName: "--color-green-400", value: "#56df96" },
      { name: "green/500", varName: "--color-green-500", value: "#2cd77c" },
      { name: "green/600", varName: "--color-green-600", value: "#28c471" },
      { name: "green/700", varName: "--color-green-700", value: "#1f9958" },
      { name: "green/800", varName: "--color-green-800", value: "#187644" },
      { name: "green/900", varName: "--color-green-900", value: "#125a34" },
    ],
  },
  {
    title: "Grey",
    swatches: [
      { name: "grey/50", varName: "--color-grey-50", value: "#f9f9f9" },
      { name: "grey/100", varName: "--color-grey-100", value: "#f2f2f2" },
      { name: "grey/200", varName: "--color-grey-200", value: "#dddddd" },
      { name: "grey/300", varName: "--color-grey-300", value: "#bbbbbb" },
      { name: "grey/400", varName: "--color-grey-400", value: "#999999" },
      { name: "grey/500", varName: "--color-grey-500", value: "#888888" },
      { name: "grey/600", varName: "--color-grey-600", value: "#666666" },
      { name: "grey/700", varName: "--color-grey-700", value: "#505050" },
      { name: "grey/800", varName: "--color-grey-800", value: "#333333" },
      { name: "grey/900", varName: "--color-grey-900", value: "#1a1a1a" },
    ],
  },
  {
    title: "White (alpha)",
    swatches: [
      { name: "White 100%", varName: "--color-white-100", value: "#ffffff" },
      { name: "White 90%", varName: "--color-white-90", value: "#ffffffe5" },
      { name: "White 80%", varName: "--color-white-80", value: "#ffffffcc" },
      { name: "White 70%", varName: "--color-white-70", value: "#ffffffb2" },
      { name: "White 60%", varName: "--color-white-60", value: "#ffffff99" },
      { name: "White 50%", varName: "--color-white-50", value: "#ffffff80" },
      { name: "White 40%", varName: "--color-white-40", value: "#ffffff66" },
      { name: "White 30%", varName: "--color-white-30", value: "#ffffff4d" },
      { name: "White 20%", varName: "--color-white-20", value: "#ffffff33" },
      { name: "White 10%", varName: "--color-white-10", value: "#ffffff1a" },
    ],
  },
  {
    title: "Black (alpha)",
    swatches: [
      { name: "Black 100%", varName: "--color-black-100", value: "#000000" },
      { name: "Black 90%", varName: "--color-black-90", value: "#000000e5" },
      { name: "Black 80%", varName: "--color-black-80", value: "#000000cc" },
      { name: "Black 70%", varName: "--color-black-70", value: "#000000b2" },
      { name: "Black 60%", varName: "--color-black-60", value: "#00000099" },
      { name: "Black 50%", varName: "--color-black-50", value: "#00000080" },
      { name: "Black 40%", varName: "--color-black-40", value: "#00000066" },
      { name: "Black 30%", varName: "--color-black-30", value: "#0000004d" },
      { name: "Black 20%", varName: "--color-black-20", value: "#00000033" },
      { name: "Black 10%", varName: "--color-black-10", value: "#0000001a" },
    ],
  },
];

type SemanticSwatch = { name: string; varName: string; refers: string };

const semanticGroups: { title: string; swatches: SemanticSwatch[] }[] = [
  {
    title: "Text",
    swatches: [
      {
        name: "text/primary",
        varName: "--color-text-primary",
        refers: "--color-grey-900",
      },
      {
        name: "text/secondary",
        varName: "--color-text-secondary",
        refers: "--color-grey-600",
      },
      {
        name: "text/grey",
        varName: "--color-text-grey",
        refers: "--color-grey-400",
      },
      {
        name: "text/inverse",
        varName: "--color-text-inverse",
        refers: "--color-white-100",
      },
      {
        name: "text/recommend",
        varName: "--color-text-recommend",
        refers: "--color-blue-500",
      },
      {
        name: "text/footer link",
        varName: "--color-text-footer-link",
        refers: "--color-white-60",
      },
      {
        name: "text/footer caption",
        varName: "--color-text-footer-caption",
        refers: "--color-white-50",
      },
    ],
  },
  {
    title: "Background",
    swatches: [
      {
        name: "background/white",
        varName: "--color-background-white",
        refers: "--color-white-100",
      },
      {
        name: "background/grey",
        varName: "--color-background-grey",
        refers: "--color-grey-50",
      },
      {
        name: "background/active",
        varName: "--color-background-active",
        refers: "--color-primary-500",
      },
      {
        name: "background/pressed",
        varName: "--color-background-pressed",
        refers: "--color-primary-700",
      },
      {
        name: "background/recommend",
        varName: "--color-background-recommend",
        refers: "--color-blue-500",
      },
      {
        name: "background/pick",
        varName: "--color-background-pick",
        refers: "--color-yellow-500",
      },
      {
        name: "background/update",
        varName: "--color-background-update",
        refers: "--color-green-500",
      },
      {
        name: "background/primary btn",
        varName: "--color-background-primary-btn",
        refers: "--color-grey-900",
      },
      {
        name: "background/secondary btn",
        varName: "--color-background-secondary-btn",
        refers: "--color-grey-700",
      },
      {
        name: "background/footer",
        varName: "--color-background-footer",
        refers: "--color-grey-800",
      },
      {
        name: "background/divider",
        varName: "--color-background-divider",
        refers: "--color-white-20",
      },
      {
        name: "background/pagenation",
        varName: "--color-background-pagenation",
        refers: "--color-white-10",
      },
    ],
  },
  {
    title: "Border",
    swatches: [
      {
        name: "border/primary",
        varName: "--color-border-primary",
        refers: "--color-grey-900",
      },
      {
        name: "border/secondary",
        varName: "--color-border-secondary",
        refers: "--color-grey-300",
      },
      {
        name: "border/focus",
        varName: "--color-border-focus",
        refers: "--color-primary-600",
      },
    ],
  },
  {
    title: "Icon",
    swatches: [
      {
        name: "icon/grey",
        varName: "--color-icon-grey",
        refers: "--color-grey-800",
      },
      {
        name: "icon/light-grey",
        varName: "--color-icon-light-grey",
        refers: "--color-grey-300",
      },
    ],
  },
];

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        fontSize: "var(--font-size-18)",
        fontWeight: "var(--font-weight-bold)",
        lineHeight: "var(--line-height-20)",
        color: "var(--color-text-primary)",
        margin: 0,
        marginBottom: "var(--spacing-sm)",
      }}
    >
      {children}
    </h3>
  );
}

function PrimitiveSwatch({ swatch }: { swatch: Swatch }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xxs)",
        padding: "var(--spacing-xs)",
        border: "1px solid var(--color-grey-200)",
        borderRadius: "8px",
        background: "var(--color-background-white)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "64px",
          borderRadius: "6px",
          background: `var(${swatch.varName})`,
          border: "1px solid var(--color-grey-100)",
        }}
        aria-label={swatch.name}
      />
      <div
        style={{
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-bold)",
          color: "var(--color-text-primary)",
        }}
      >
        {swatch.name}
      </div>
      <code
        style={{
          fontSize: "var(--font-size-11)",
          color: "var(--color-text-secondary)",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        {swatch.varName}
      </code>
      {swatch.value && (
        <code
          style={{
            fontSize: "var(--font-size-11)",
            color: "var(--color-text-grey)",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          {swatch.value}
        </code>
      )}
    </div>
  );
}

function SemanticRow({ swatch }: { swatch: SemanticSwatch }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr 1fr",
        gap: "var(--spacing-md)",
        alignItems: "center",
        padding: "var(--spacing-xs) var(--spacing-sm)",
        borderBottom: "1px solid var(--color-grey-100)",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "40px",
          borderRadius: "6px",
          background: `var(${swatch.varName})`,
          border: "1px solid var(--color-grey-200)",
        }}
        aria-label={swatch.name}
      />
      <div>
        <div
          style={{
            fontSize: "var(--font-size-13)",
            fontWeight: "var(--font-weight-bold)",
            color: "var(--color-text-primary)",
          }}
        >
          {swatch.name}
        </div>
        <code
          style={{
            fontSize: "var(--font-size-11)",
            color: "var(--color-text-secondary)",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          {swatch.varName}
        </code>
      </div>
      <code
        style={{
          fontSize: "var(--font-size-11)",
          color: "var(--color-text-grey)",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        → var({swatch.refers})
      </code>
    </div>
  );
}

function ColorTokens({ mode }: { mode: "primitive" | "semantic" | "all" }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        padding: "var(--spacing-lg)",
        fontFamily: "var(--font-family-base)",
      }}
    >
      {(mode === "primitive" || mode === "all") &&
        primitiveGroups.map((group) => (
          <section key={group.title}>
            <GroupHeading>{group.title}</GroupHeading>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "var(--spacing-sm)",
              }}
            >
              {group.swatches.map((s) => (
                <PrimitiveSwatch key={s.varName} swatch={s} />
              ))}
            </div>
          </section>
        ))}
      {(mode === "semantic" || mode === "all") &&
        semanticGroups.map((group) => (
          <section key={group.title}>
            <GroupHeading>{group.title}</GroupHeading>
            <div
              style={{
                background: "var(--color-background-white)",
                border: "1px solid var(--color-grey-200)",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              {group.swatches.map((s) => (
                <SemanticRow key={s.varName} swatch={s} />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}

const meta = {
  title: "Tokens/Colors",
  component: ColorTokens,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma 변수에서 추출한 색상 토큰. Primitive 70개 + Semantic 24개. " +
          "Semantic 토큰은 Primitive를 var()로 참조합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: { type: "radio" },
      options: ["primitive", "semantic", "all"],
    },
  },
} satisfies Meta<typeof ColorTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: { mode: "all" },
};

export const Primitive: Story = {
  args: { mode: "primitive" },
};

export const Semantic: Story = {
  args: { mode: "semantic" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("text/primary")).toBeInTheDocument();
    await expect(
      await canvas.findByText("background/active"),
    ).toBeInTheDocument();
  },
};
