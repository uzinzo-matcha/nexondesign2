import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders NEXON wordmark with accessible name", () => {
    render(<Logo />);
    expect(screen.getByAltText("NEXON")).toBeInTheDocument();
  });

  it("uses Figma spec default dimensions", () => {
    render(<Logo />);
    const img = screen.getByAltText("NEXON");
    expect(img).toHaveAttribute("width", "100");
    expect(img).toHaveAttribute("height", "24");
  });

  it("forwards className to the underlying img", () => {
    render(<Logo className="custom-size" />);
    expect(screen.getByAltText("NEXON")).toHaveClass("custom-size");
  });
});
