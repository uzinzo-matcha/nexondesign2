import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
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

const ICON_COMPONENTS = [
  { name: "IconNewpage", Component: IconNewpage },
  { name: "IconMenu", Component: IconMenu },
  { name: "IconChevronLeft", Component: IconChevronLeft },
  { name: "IconChevronRight", Component: IconChevronRight },
  { name: "IconSearch", Component: IconSearch },
  { name: "IconLocation", Component: IconLocation },
  { name: "IconDesktop", Component: IconDesktop },
  { name: "IconMobile", Component: IconMobile },
  { name: "IconCard", Component: IconCard },
];

describe("Icon", () => {
  it("renders 24x24 svg with currentColor fill by default", () => {
    const { container } = render(<Icon />);
    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("width")).toBe("24");
    expect(svg?.getAttribute("height")).toBe("24");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg?.getAttribute("fill")).toBe("currentColor");
  });

  it("hides itself from a11y tree when no title is given", () => {
    const { container } = render(<Icon />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("role")).toBeNull();
  });

  it("exposes role=img and aria-label when title is given", () => {
    const { container, getByLabelText } = render(<Icon title="search" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-hidden")).toBeNull();
    expect(getByLabelText("search")).toBe(svg);
  });

  it("forwards size to width and height", () => {
    const { container } = render(<Icon size={32} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("32");
    expect(svg?.getAttribute("height")).toBe("32");
  });
});

describe.each(ICON_COMPONENTS)("$name", ({ Component }) => {
  it("renders a single svg element with at least one path", () => {
    const { container } = render(<Component />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBe(1);
    const paths = container.querySelectorAll("path");
    expect(paths.length).toBeGreaterThan(0);
  });

  it("inherits color via currentColor", () => {
    const { container } = render(<Component />);
    expect(container.querySelector("svg")?.getAttribute("fill")).toBe(
      "currentColor",
    );
  });
});
