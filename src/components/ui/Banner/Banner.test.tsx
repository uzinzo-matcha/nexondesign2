import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Banner } from "./Banner";

describe("Banner", () => {
  it("renders an image with default alt text", () => {
    render(<Banner />);
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("alt")).toBeTruthy();
  });

  it("uses a custom src and alt when provided", () => {
    render(<Banner src="/custom.png" alt="custom banner" />);
    const img = screen.getByRole("img") as HTMLImageElement;
    expect(img.getAttribute("src")).toBe("/custom.png");
    expect(img).toHaveAttribute("alt", "custom banner");
  });

  it("merges custom className with the internal class", () => {
    const { container } = render(<Banner className="my-extra" />);
    const root = container.firstChild as HTMLElement;
    expect(root.className).toContain("banner");
    expect(root.className).toContain("my-extra");
  });
});
